# Minecraft AFK Bot

بوت محلي بسيط يحافظ على اتصال حساب Minecraft بسيرفر مصرح به، مع دعم منفصل لـ **Java Edition** و**Bedrock Edition**.

> استخدم هذا المشروع فقط في سيرفر تملكه أو يسمح صراحةً بالـAFK bots. لا يستعمل المشروع لتجاوز تسجيل الدخول أو قوانين السيرفرات.

## Server configuration

```text
Host: ARBICSMP.aternos.me
Port: 16503
Platform: PaperMC / Java or a Bedrock bridge
```

## Requirements

يحتاج المشروع إلى Node.js 18 أو أحدث. لا تضع كلمات السر أو رموز الدخول داخل الملفات أو GitHub. أنشئ نسخة من `.env.example` باسم `.env` وعدّل الاسم والإصدار فقط.

```bash
npm install
cp .env.example .env
```

## Java Edition

```bash
npm run java
```

يستعمل البوت اتصال Java محلياً، ويعيد الاتصال بعد الانقطاع. الإعداد الافتراضي `MC_AUTH=offline` مناسب فقط للسيرفرات التي تسمح بالدخول offline-mode.

## Bedrock Edition

```bash
npm run bedrock
```

يحتاج Bedrock إلى منفذ Bedrock فعلي أو Bridge مثل Geyser؛ منفذ Java وحده لا يكفي عادةً. إذا كان السيرفر يستعمل Geyser، استعمل منفذ Bedrock الذي يعرضه صاحب السيرفر، وليس بالضرورة `16503`.

## Environment variables

| Variable | Example | Description |
|---|---|---|
| `MC_HOST` | `ARBICSMP.aternos.me` | Server hostname |
| `MC_PORT` | `16503` | Java or Bedrock port |
| `MC_USERNAME` | `KAMAL_AFK_BOT` | Bot username |
| `MC_AUTH` | `offline` | Authentication mode allowed by the server |
| `MC_VERSION` | `1.21.1` | Java version |
| `MC_BEDROCK_VERSION` | `1.21.0` | Bedrock protocol version |
| `AFK_INTERVAL_MS` | `45000` | Movement interval in milliseconds |
| `AI_API_KEY` | empty | API key for an OpenAI-compatible AI provider; keep it only in local `.env` |
| `AI_BASE_URL` | `https://api.openai.com/v1` | API base URL |
| `AI_MODEL` | `gpt-4o-mini` | Chat model name |
| `AI_COMMAND_PREFIX` | `!ai` | Prefix used before an AI question |
| `AI_ALLOWED_USERS` | `*` | Comma-separated usernames, or `*` for everyone |
| `AI_COOLDOWN_MS` | `8000` | Minimum delay between questions from one player |

## AI chat

The Java bot can answer questions in the Minecraft chat through an OpenAI-compatible API. The feature is disabled until you add a key locally.

```bash
cp .env.example .env
```

Then open `.env` and fill only this field:

```env
AI_API_KEY=ضع_مفتاح_API_هنا
```

The default provider is OpenAI. For another compatible provider, change `AI_BASE_URL` and `AI_MODEL`; for example, OpenRouter uses `https://openrouter.ai/api/v1`. Never paste the real key into GitHub, README files, screenshots, or Discord.

Inside the server, use:

```text
!ai كيفاش نلقى الحديد؟
```

The bot responds only to the configured command, keeps a short per-player conversation history, limits message length, applies a cooldown, and can restrict access with `AI_ALLOWED_USERS=PlayerOne,PlayerTwo`. Use `AI_ALLOWED_USERS=*` only if you want everyone on an authorized server to use it.

## Troubleshooting

إذا فشل الاتصال، تأكد من أن سيرفر Aternos شغال، وأن العنوان والمنفذ صحيحان، وأن نسخة Minecraft مطابقة. إذا رفض السيرفر البوت، لا تحاول تجاوز الرفض؛ راجع قوانين السيرفر أو إعدادات PaperMC وGeyser.

## GitHub contribution path

هذا المشروع مناسب للتطوير المفتوح المصدر: يمكن إضافة logging، ملف إعدادات، أوامر status، واختبارات، ثم فتح Pull Request موثق من مساهم آخر.
