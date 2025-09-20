const OpenAI = require('openai');

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

async function getBudgetSuggestions({ income = 0, totals = [], savingsGoalPercent = 20 }) {
  if (!client) {
    const top = totals.slice(0,5).map(t => ({ category: t._id, avgMonthly: t.total / 3 }));
    const suggestions = top.map(t => ({ category: t.category, target: Math.round(t.avgMonthly * 0.9) }));
    return { source: 'heuristic', income, savingsGoalPercent, suggestions, note: 'OpenAI key not set — using simple heuristic.' };
  }

  const prompt = `You are a helpful budgeting assistant. Monthly income: ${income}. Savings goal percent: ${savingsGoalPercent}. Category totals over last 3 months: ${JSON.stringify(totals)}. Return a JSON with keys: summary (1-2 sentences), suggestions (array of {category, target_monthly}), tips (2 short tips).`;

  const resp = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 400
  });
  const text = resp.choices?.[0]?.message?.content || '';
  try {
    const jsonStart = text.indexOf('{');
    const jsonText = jsonStart >= 0 ? text.slice(jsonStart) : text;
    const parsed = JSON.parse(jsonText);
    return { source: 'openai', parsed };
  } catch (e) {
    return { source: 'openai', raw: text };
  }
}

module.exports = { getBudgetSuggestions };
