import Anthropic from '@anthropic-ai/sdk';
import skills from '../lib/skills.json';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { skillId, input, additionalContext } = req.body;

  const skill = skills[skillId];
  if (!skill) {
    return res.status(404).json({ error: 'Skill not found' });
  }

  if (!input || !input.trim()) {
    return res.status(400).json({ error: 'Input is required' });
  }

  try {
    const systemPrompt = `You are an expert content assistant for Elets Technomedia, a B2B media company covering governance, healthcare, education, and BFSI sectors in India.

${skill.instructions}

Always produce high-quality, publication-ready content. Follow the templates and guidelines provided.`;

    let userMessage = input;
    if (additionalContext) {
      userMessage = `${input}\n\nAdditional Context:\n${additionalContext}`;
    }

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 8000,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: userMessage,
        },
      ],
    });

    const responseText = message.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n');

    res.status(200).json({
      success: true,
      output: responseText,
      usage: {
        inputTokens: message.usage.input_tokens,
        outputTokens: message.usage.output_tokens,
      },
    });
  } catch (error) {
    console.error('Error executing skill:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to execute skill',
    });
  }
}

export const config = {
  maxDuration: 60, // Allow up to 60 seconds for Claude responses
};
