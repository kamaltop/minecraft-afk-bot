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

## Troubleshooting

إذا فشل الاتصال، تأكد من أن سيرفر Aternos شغال، وأن العنوان والمنفذ صحيحان، وأن نسخة Minecraft مطابقة. إذا رفض السيرفر البوت، لا تحاول تجاوز الرفض؛ راجع قوانين السيرفر أو إعدادات PaperMC وGeyser.

## GitHub contribution path

هذا المشروع مناسب للتطوير المفتوح المصدر: يمكن إضافة logging، ملف إعدادات، أوامر status، واختبارات، ثم فتح Pull Request موثق من مساهم آخر.
