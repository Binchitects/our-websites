using System.Net.Http.Headers;
using System.Text.Json;
using Argus.Site.Api.Configuration;
using Microsoft.Extensions.Options;

namespace Argus.Site.Api.Releases;

public sealed record ChangeEntry(
    string Tag,
    string Name,
    DateTimeOffset? PublishedAt,
    string Url,
    string? Summary,
    bool Prerelease);

public sealed record ReleaseFeedResult(
    string Source,
    DateTimeOffset FetchedAt,
    IReadOnlyList<ChangeEntry> Releases);

/// <summary>
/// The releases shown on the changelog page. They come from the repository's own
/// GitHub releases, kept for ten minutes, with a small built-in list for the
/// deployments that have no way out to the internet (the same hosts the product is for).
/// </summary>
public sealed class ReleaseFeed(
    IHttpClientFactory httpClientFactory,
    IOptions<SiteOptions> options,
    ILogger<ReleaseFeed> logger)
{
    private const string Repository = "Binchitects/farzan";
    private static readonly TimeSpan CacheFor = TimeSpan.FromMinutes(10);
    private static readonly TimeSpan RetryAfterFailure = TimeSpan.FromMinutes(1);

    private readonly SemaphoreSlim _lock = new(1, 1);
    private ReleaseFeedResult? _cached;

    /// <summary>What the changelog falls back to when GitHub is out of reach. Kept short on purpose.</summary>
    private static readonly ChangeEntry[] Fallback =
    [
        new("v8.9.0", "Arena as Code Arena's update server, and triage at scale", new DateTimeOffset(2026, 12, 17, 0, 0, 0, TimeSpan.Zero),
            "https://github.com/Binchitects/farzan/releases/tag/v8.9.0",
            "Admin publishes Code Arena versions signed with the stack's own CA, and developers update from the Arena. Events are tagged by a cascade, so Laya reads only what nothing cheaper can answer.",
            false),
        new("v8.8.0", "Incremental backups and maintenance mode", new DateTimeOffset(2026, 12, 14, 0, 0, 0, TimeSpan.Zero),
            "https://github.com/Binchitects/farzan/releases/tag/v8.8.0",
            "A full backup each week and an incremental one every day, much faster backups, and a maintenance mode in the app and a maintenance page for upgrades.",
            false),
        new("v8.7.0", "Accounts and payments, 3D models, plugins that make media", new DateTimeOffset(2026, 12, 13, 0, 0, 0, TimeSpan.Zero),
            "https://github.com/Binchitects/farzan/releases/tag/v8.7.0",
            "Prepaid accounts with a ledger and refunds, 3D models ready to print, video, music and picture edits by API key, and plugins that make pictures, speech, music, video and 3D models.",
            false),
        new("v8.4.0", "Core Intel: one place for code, documents and data", new DateTimeOffset(2026, 12, 1, 0, 0, 0, TimeSpan.Zero),
            "https://github.com/Binchitects/farzan/releases/tag/v8.4.0",
            "The code index becomes Core Intel, with scopes that narrow what a chat or a team can see, and a rebuilt semantic search.",
            false),
        new("v8.3.0", "Plugins v3", new DateTimeOffset(2026, 11, 27, 0, 0, 0, TimeSpan.Zero),
            "https://github.com/Binchitects/farzan/releases/tag/v8.3.0",
            "Plugins with server code, pages and panels, a versioned host API, signed packages and per-scope grants, each run apart from the app.",
            false),
        new("v8.0.0", "Farzan Arena, and the app as the model gateway", new DateTimeOffset(2026, 11, 13, 0, 0, 0, TimeSpan.Zero),
            "https://github.com/Binchitects/farzan/releases/tag/v8.0.0",
            "The product is renamed Farzan Arena, and the app itself is the model gateway.",
            false),
    ];

    public async Task<ReleaseFeedResult> GetAsync(CancellationToken cancellationToken)
    {
        var cached = _cached;
        if (cached is not null && DateTimeOffset.UtcNow - cached.FetchedAt < CacheFor)
            return cached;

        await _lock.WaitAsync(cancellationToken);
        try
        {
            cached = _cached;
            if (cached is not null && DateTimeOffset.UtcNow - cached.FetchedAt < CacheFor)
                return cached;

            var now = DateTimeOffset.UtcNow;
            try
            {
                var releases = await FetchAsync(cancellationToken);
                if (releases.Count > 0)
                {
                    _cached = new ReleaseFeedResult("github", now, releases);
                    return _cached;
                }
            }
            catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException or JsonException)
            {
                logger.LogWarning(ex, "GitHub releases could not be read; serving the built-in list.");
            }

            // Keep the last good answer if there was one; the page should not go blank
            // because GitHub had a bad minute.
            _cached = cached is { Source: "github" }
                ? cached with { FetchedAt = now }
                : new ReleaseFeedResult("fallback", now, Fallback);

            // Retry soon, without asking GitHub on every page view.
            if (_cached.Source == "fallback")
                _cached = _cached with { FetchedAt = now - CacheFor + RetryAfterFailure };

            return _cached;
        }
        finally
        {
            _lock.Release();
        }
    }

    private async Task<IReadOnlyList<ChangeEntry>> FetchAsync(CancellationToken cancellationToken)
    {
        var client = httpClientFactory.CreateClient();
        client.DefaultRequestHeaders.UserAgent.Add(new ProductInfoHeaderValue("farzan-site", "1.0"));
        client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/vnd.github+json"));
        client.DefaultRequestHeaders.Add("X-GitHub-Api-Version", "2022-11-28");

        var token = options.Value.GitHubToken;
        if (!string.IsNullOrWhiteSpace(token))
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeout.CancelAfter(TimeSpan.FromSeconds(5));

        using var response = await client.GetAsync(
            $"https://api.github.com/repos/{Repository}/releases?per_page=15",
            timeout.Token);
        response.EnsureSuccessStatusCode();

        await using var stream = await response.Content.ReadAsStreamAsync(timeout.Token);
        using var document = await JsonDocument.ParseAsync(stream, cancellationToken: timeout.Token);

        var entries = new List<ChangeEntry>();
        foreach (var release in document.RootElement.EnumerateArray())
        {
            if (release.TryGetProperty("draft", out var draft) && draft.GetBoolean())
                continue;

            var tag = release.TryGetProperty("tag_name", out var tagElement) ? tagElement.GetString() : null;
            if (string.IsNullOrWhiteSpace(tag))
                continue;

            var name = release.TryGetProperty("name", out var nameElement) ? nameElement.GetString() : null;
            DateTimeOffset? publishedAt = release.TryGetProperty("published_at", out var publishedElement)
                && publishedElement.ValueKind == JsonValueKind.String
                && publishedElement.TryGetDateTimeOffset(out var parsed)
                    ? parsed
                    : null;
            var url = release.TryGetProperty("html_url", out var urlElement) ? urlElement.GetString() : null;
            var body = release.TryGetProperty("body", out var bodyElement) ? bodyElement.GetString() : null;
            var prerelease = release.TryGetProperty("prerelease", out var preElement) && preElement.GetBoolean();

            entries.Add(new ChangeEntry(
                tag,
                string.IsNullOrWhiteSpace(name) ? tag : name,
                publishedAt,
                string.IsNullOrWhiteSpace(url) ? $"https://github.com/{Repository}/releases/tag/{tag}" : url,
                Summarize(body),
                prerelease));
        }

        return entries;
    }

    /// <summary>The first paragraph of a release's notes, which is where the release says what it is.</summary>
    private static string? Summarize(string? body)
    {
        if (string.IsNullOrWhiteSpace(body))
            return null;

        foreach (var raw in body.Replace("\r\n", "\n").Split('\n'))
        {
            var line = raw.Trim();
            if (line.Length == 0 || line.StartsWith('#') || line.StartsWith('>') || line.StartsWith('<')
                || line.StartsWith("- ") || line.StartsWith("###") || line.StartsWith("![") || line.Contains("badge"))
                continue;

            var text = System.Text.RegularExpressions.Regex.Replace(line, @"\[([^\]]+)\]\([^)]+\)", "$1");
            if (text.Length > 420)
                text = text[..417].TrimEnd() + "…";
            return text;
        }

        return null;
    }
}
