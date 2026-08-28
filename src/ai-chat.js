const enabled = Boolean(process.env.AI_API_KEY);
const prefix = process.env.AI_COMMAND_PREFIX || '!ai';
const model = process.env.AI_MODEL || 'gpt-4o-mini';
const baseUrl = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
const allowedUsers = (process.env.AI_ALLOWED_USERS || '*').split(',').map((name) => name.trim().toLowerCase()).filter(Boolean);
const cooldownMs = Number(process.env.AI_COOLDOWN_MS || 8000);
const maxQuestionLength = Number(process.env.AI_MAX_QUESTION_LENGTH || 180);
const maxReplyLength = Number(process.env.AI_MAX_REPLY_LENGTH || 220);
const history = new Map();
const lastRequestAt = new Map();

function isAllowed(username) {
  return allowedUsers.includes('*') || allowedUsers.includes(username.toLowerCase());
}

function cleanReply(text) {
  return String(text || '').replace(/\s+/g, ' ').trim().slice(0, maxReplyLength);
}

async function askAi(username, question) {
  const now = Date.now();
  const previous = lastRequestAt.get(username) || 0;
  if (now - previous < cooldownMs) return `انتظر ${Math.ceil((cooldownMs - (now - previous)) / 1000)} ثواني قبل سؤال آخر.`;
  lastRequestAt.set(username, now);

  const messages = history.get(username) || [];
  messages.push({ role: 'user', content: question });
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.AI_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      max_tokens: 120,
      messages: [
        { role: 'system', content: 'أنت مساعد Minecraft داخل سيرفر. أجب باختصار وبأدب، في جملة أو جملتين فقط. لا تنفذ أو تقترح أوامر خطيرة، ولا تدّعي امتلاك صلاحيات داخل السيرفر.' },
        ...messages.slice(-6)
      ]
    })
  });

  if (!response.ok) throw new Error(`AI API returned HTTP ${response.status}`);
  const data = await response.json();
  const answer = cleanReply(data.choices?.[0]?.message?.content);
  if (!answer) throw new Error('AI API returned an empty response');
  messages.push({ role: 'assistant', content: answer });
  history.set(username, messages.slice(-6));
  return answer;
}

export function attachAiChat(bot) {
  if (!enabled) {
    console.log('[AI] Disabled. Add AI_API_KEY to .env to enable !ai chat.');
    return;
  }
  console.log(`[AI] Enabled with model ${model}. Use ${prefix} <question>`);
  bot.on('chat', async (username, message) => {
    if (!username || username === bot.username || !message.startsWith(`${prefix} `)) return;
    if (!isAllowed(username)) {
      bot.chat(`${username}: ليس لديك صلاحية استعمال مساعد الذكاء الاصطناعي.`);
      return;
    }
    const question = message.slice(prefix.length).trim().slice(0, maxQuestionLength);
    if (!question) return bot.chat(`${username}: اكتب سؤالك بعد ${prefix}.`);
    try {
      bot.chat(`${username}: ${await askAi(username, question)}`);
    } catch (error) {
      console.error('[AI] Request failed:', error.message);
      bot.chat(`${username}: تعذر الحصول على رد الآن.`);
    }
  });
}
