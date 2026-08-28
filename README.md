# Minecraft AFK Bot

بوت محلي يحافظ على اتصال حساب Minecraft بسيرفر مصرح به، مع تشغيل منفصل لـ **Java Edition** و**Bedrock Edition** ودعم إعدادات Aternos المختلفة.

> استخدم المشروع فقط في سيرفر تملكه أو لديك إذن واضح لاستعمال AFK bots. لا يحاول المشروع تجاوز المصادقة أو قوانين السيرفر.

## Requirements

يحتاج المشروع إلى Node.js 18 أو أحدث. نزّل المشروع وثبّت الاعتماديات:

```bash
git clone https://github.com/kamaltop/minecraft-afk-bot.git
cd minecraft-afk-bot
npm install
cp .env.example .env
```

## إعداد Java / Paper

في ملف `.env` استعمل عنوان ومنفذ **Java** الظاهرين في صفحة Connect داخل Aternos:

```env
MC_HOST=ARBICSMP.aternos.me
MC_PORT=16503
MC_USERNAME=KAMAL_AFK_BOT
MC_AUTH=offline
MC_VERSION=1.21.1
AFK_INTERVAL_MS=45000
```

ثم شغّل:

```bash
npm run java
```

يعمل `MC_AUTH=offline` فقط إذا كان السيرفر يسمح بـ offline-mode. إذا كان السيرفر online-mode، يجب استعمال مصادقة رسمية مناسبة؛ لا تضع كلمة السر في `.env` أو GitHub.

## إعداد Bedrock / Geyser

Bedrock يحتاج **عنوان ومنفذ Bedrock الخاصين به**. لا تفترض أن منفذ Java `16503` هو منفذ Bedrock. انسخ منفذ Bedrock UDP الذي يظهره Aternos أو الذي يقدمه Geyser، ثم ضع:

```env
BEDROCK_HOST=ARBICSMP.aternos.me
BEDROCK_PORT=19132
BEDROCK_USERNAME=KAMAL_BEDROCK_BOT
BEDROCK_AUTH=offline
MC_BEDROCK_VERSION=1.21.0
BEDROCK_AFK_INTERVAL_MS=45000
```

ثم شغّل:

```bash
npm run bedrock
```

إذا كان Java وBedrock يدخلان عبر Geyser إلى نفس العالم، فاستعمل منفذ Bedrock الذي يعرضه Geyser، وليس منفذ Java تلقائياً.

## AI chat

محادثة الذكاء الاصطناعي متاحة حالياً لبوت Java عبر الأمر `!ai`. ضع المفتاح في ملف `.env` المحلي فقط:

```env
AI_API_KEY=ضع_مفتاح_API_هنا
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
AI_COMMAND_PREFIX=!ai
AI_ALLOWED_USERS=اسم_اللاعب
AI_COOLDOWN_MS=8000
```

داخل السيرفر:

```text
!ai كيفاش نلقى الحديد؟
```

يستعمل البوت رداً قصيراً، وذاكرة محادثة محدودة، وتبريداً بين الطلبات. لا تنشر المفتاح الحقيقي في GitHub أو README أو الصور أو Discord.

## Troubleshooting

إذا ظهر `Disconnected`، تحقق من أن Aternos في حالة Online، وأنك نسخت عنوان ومنفذ Java أو Bedrock الصحيحين، وأن نسخة البروتوكول مناسبة. بالنسبة إلى Java offline، تحقق من إعداد `online-mode` وقوانين السيرفر. بالنسبة إلى Bedrock، تحقق من أن المنفذ UDP الخاص بـ Bedrock أو Geyser مفتوح ومختلف عن منفذ Java عند الحاجة.

## Scripts

| الأمر | الوظيفة |
|---|---|
| `npm run java` | تشغيل بوت Java / Paper |
| `npm run bedrock` | تشغيل بوت Bedrock / Geyser |

اترك نافذة Terminal أو PowerShell مفتوحة أثناء التشغيل. إغلاقها يوقف البوت.
