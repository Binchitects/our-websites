#!/usr/bin/env bash
# Checks the Code Arena static site of a running stack.
#   BASE_URL=https://code-arena.binchitects.com CURL_OPTS=-k ./tests/smoke/code-arena.sh
set -euo pipefail

BASE_URL="${BASE_URL:-http://127.0.0.1:8080}"
CURL_OPTS="${CURL_OPTS:-}"
tmp="$(mktemp -d)"

fail() { echo "FAIL: $*" >&2; exit 1; }
pass() { echo "ok   $*"; }

fetch() { curl $CURL_OPTS -sS -D "$tmp/headers" -o "$tmp/body" "$@"; }
code() { curl $CURL_OPTS -sS -o /dev/null -w '%{http_code}' "$@"; }

echo "Code Arena smoke test against $BASE_URL"

check_route() {
  local route="$1" expected="$2"
  [ "$(code "$BASE_URL$route")" = "200" ] || fail "$route did not answer 200"
  fetch "$BASE_URL$route"
  grep -qi "<title>.*$expected.*</title>" "$tmp/body" || fail "$route has the wrong title"
  grep -q 'rel="canonical" href="https://code-arena.binchitects.com' "$tmp/body" || fail "$route has no canonical URL"
  pass "$route serves its prerendered shell"
}

check_route "/" "Code Arena"
check_route "/features" "Features"
check_route "/install" "Install"
check_route "/security" "Security"
check_route "/farzan-arena" "Farzan Arena"
check_route "/privacy" "Privacy"
check_route "/fa" "Code Arena"
check_route "/fa/install" "نصب"

[ "$(code "$BASE_URL/nope")" = "404" ] || fail "an unknown path did not answer 404"
pass "an unknown path answers 404"

fetch "$BASE_URL/fa"
grep -qi '<html[^>]*lang="fa"[^>]*dir="rtl"' "$tmp/body" || fail "the Persian shell is not RTL"
pass "the Persian shell declares its language and direction"

fetch "$BASE_URL/sitemap.xml"
grep -q "code-arena.binchitects.com/install" "$tmp/body" || fail "the sitemap does not list /install"
fetch "$BASE_URL/robots.txt"
grep -q "Sitemap: https://code-arena.binchitects.com/sitemap.xml" "$tmp/body" || fail "robots.txt does not name the sitemap"
pass "sitemap.xml and robots.txt are present"

fetch "$BASE_URL/"
if grep -q 'rel="stylesheet"' "$tmp/body"; then fail "the stylesheet is a render-blocking request"; fi
grep -q '<style>' "$tmp/body" || fail "the stylesheet was not inlined"
for header in content-security-policy x-content-type-options referrer-policy permissions-policy; do
  grep -qi "^$header:" "$tmp/headers" || fail "the site does not send $header"
done
pass "inline CSS and security headers are present"
echo "All Code Arena checks passed."
