import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// POST /api/ai/breakdown
router.post('/breakdown', protect, async (req, res) => {
  try {
    const { title, category = 'General' } = req.body;
    if (!title?.trim()) {
      return res.status(400).json({ message: 'Task title is required' });
    }

    // Use real OpenAI-compatible API if AI_API_KEY is configured in .env
    if (process.env.AI_API_KEY) {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.AI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content: 'Return JSON only: {"description": "1-2 sentence summary", "subtasks": ["step 1", "step 2", "step 3"]}',
            },
            {
              role: 'user',
              content: `Break down this ${category} task into actionable steps: ${title}`,
            },
          ],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const parsed = JSON.parse(data.choices[0].message.content);
        return res.json(parsed);
      }
    }

    // Documented Mock AI Fallback (when AI_API_KEY is omitted or unavailable)
    res.json({
      description: `Execute "${title}" within ${category} by defining clear requirements, building the core deliverable, and testing edge cases.`,
      subtasks: [
        `Define scope and prerequisites for ${title}`,
        `Implement core logic and primary features`,
        `Verify edge cases and finalize documentation`,
      ],
    });
  } catch (error) {
    res.status(500).json({ message: 'AI generation failed: ' + error.message });
  }
});

export default router;