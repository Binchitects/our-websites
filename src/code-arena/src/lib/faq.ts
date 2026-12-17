export type Qa = { question: string; answer: string }

export const FAQ_EN: Qa[] = [
  { question: 'Is Code Arena free?', answer: 'Yes. It is open source under the MIT licence. You pay your model provider, if you use one; with a local model or your own Farzan Arena there is nothing to pay Binchitects.' },
  { question: 'Which models does it use?', answer: 'Signed in to Farzan Arena, the models your key may use. On its own, Anthropic, OpenAI, DeepSeek, OpenRouter, Mistral, Ollama or any OpenAI-compatible URL, with your own key.' },
  { question: 'Does it need Farzan Arena?', answer: 'No. Farzan Arena (8.0 or later) adds a shared identity, memory, budgets and the Core Intel code index, but Code Arena runs without it.' },
  { question: 'Is the IDE a browser page?', answer: 'The IDE is a native window, opened with code-arena ide. A browser version is still there with --browser, served on 127.0.0.1 only, and the static Linux builds use it.' },
  { question: 'Does it run offline?', answer: 'It can run against a model on your own network, such as Ollama or vLLM, or an Arena inside it. It is not an air-gapped product: it checks GitHub for updates once a day unless you switch that off, and it has web tools you can disable.' },
  { question: 'Is it ready for production teams?', answer: 'It is young and moving fast: the Rust line is about three weeks old, and the project still calls its status early. Since 1.0 the settings, session and memory formats and the command line are kept from one version to the next. Read the status section and try it on a task you can review.' },
  { question: 'Can it read my VS Code, Cursor or Claude Code setup?', answer: 'code-arena import brings over settings, theme, keybindings, snippets and skills from VS Code, VSCodium and Cursor. It reads AGENTS.md, CLAUDE.md and QWEN.md files, and other agents’ folders only when you name them in compat.agents.' },
]

export const FAQ_FA: Qa[] = [
  { question: 'آیا Code Arena رایگان است؟', answer: 'بله. متن‌باز با مجوز MIT است. اگر از ارائه‌دهندهٔ مدل استفاده کنید به او می‌پردازید؛ با مدل محلی یا Farzan Arena خودتان چیزی به Binchitects نمی‌پردازید.' },
  { question: 'از کدام مدل‌ها استفاده می‌کند؟', answer: 'وقتی به Farzan Arena وارد شده باشد، مدل‌هایی که کلید شما اجازه می‌دهد. به‌تنهایی: Anthropic، OpenAI، DeepSeek، OpenRouter، Mistral، Ollama یا هر نشانی سازگار با OpenAI، با کلید خودتان.' },
  { question: 'آیا به Farzan Arena نیاز دارد؟', answer: 'خیر. Farzan Arena (۸.۰ یا بعدتر) هویت مشترک، حافظه، بودجه و نمایهٔ کد Core Intel را اضافه می‌کند، اما Code Arena بدون آن هم اجرا می‌شود.' },
  { question: 'آیا IDE یک صفحهٔ مرورگر است؟', answer: 'IDE یک پنجرهٔ بومی است که با code-arena ide باز می‌شود. نسخهٔ مرورگری هم با --browser هست، فقط روی 127.0.0.1 سرو می‌شود و ساخت‌های ایستای Linux از آن استفاده می‌کنند.' },
  { question: 'آیا آفلاین کار می‌کند؟', answer: 'می‌تواند با مدلی در شبکهٔ خودتان کار کند، مثل Ollama یا vLLM، یا با Arena‌ای داخل آن. محصولی کاملاً جداافتاده نیست: مگر خاموشش کنید روزی یک‌بار برای به‌روزرسانی به GitHub سر می‌زند و ابزارهای وب دارد که می‌توانید غیرفعالشان کنید.' },
  { question: 'آیا برای تیم‌های تولیدی آماده است؟', answer: 'جوان و پرشتاب است: خط Rust حدود سه هفته عمر دارد و خود پروژه وضعیتش را هنوز «اولیه» می‌نامد. از ۱.۰ قالب تنظیمات، نشست و حافظه و خط فرمان از نسخه‌ای به نسخهٔ بعد حفظ می‌شود. بخش وضعیت را بخوانید و روی کاری که می‌توانید بازبینی کنید امتحانش کنید.' },
  { question: 'آیا تنظیمات VS Code، Cursor یا Claude Code من را می‌خواند؟', answer: 'code-arena import تنظیمات، پوسته، کلیدها، snippetها و مهارت‌ها را از VS Code، VSCodium و Cursor می‌آورد. فایل‌های AGENTS.md، CLAUDE.md و QWEN.md را می‌خواند و پوشه‌های عامل‌های دیگر را فقط وقتی که در compat.agents نام ببرید.' },
]
