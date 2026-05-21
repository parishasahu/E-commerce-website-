const Product = require('../models/Product');

// ─────────────────────────────────────────
// AI SUGGEST — POST /api/ai/suggest
// User sends a message, we return matching products
// ─────────────────────────────────────────
exports.getAISuggestions = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Please provide a message' });
    }

    // ── STEP 1: Send user message to Claude API ──
    const aiResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type':      'application/json',
        'x-api-key':         process.env.CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model:      'claude-sonnet-4-20250514',
        max_tokens: 300,
        messages: [{
          role:    'user',
          content: `You are a shopping assistant for an ecommerce store selling Men, Women and Kids products including fashion and beauty items.

The user said: "${message}"

Extract what they are looking for and return ONLY a valid JSON object — no explanation, no extra text, just the JSON:
{
  "tags": ["tag1", "tag2"],
  "gender": "men or women or kids or null",
  "subcategory": "dresses or shirts or skincare etc or null",
  "summary": "A friendly one-line reply to show the user"
}`
        }]
      })
    });

    const aiData = await aiResponse.json();

    // ── STEP 2: Parse the JSON Claude returned ──
    let intent;
    try {
      const rawText = aiData.content[0].text.trim();
      intent = JSON.parse(rawText);
    } catch {
      // If Claude doesn't return clean JSON, use fallback
      intent = {
        tags:        [],
        gender:      null,
        subcategory: null,
        summary:     'Here are some products you might like!'
      };
    }

    // ── STEP 3: Build MongoDB query from extracted intent ──
    let query = { isActive: true };

    if (intent.gender && intent.gender !== 'null') {
      query.gender = intent.gender;
    }
    if (intent.subcategory && intent.subcategory !== 'null') {
      query.subcategory = { $regex: intent.subcategory, $options: 'i' };
    }
    if (intent.tags && intent.tags.length > 0) {
      query.tags = { $in: intent.tags.map(t => new RegExp(t, 'i')) };
    }

    // ── STEP 4: Search our database ──
    let products = await Product.find(query)
      .limit(6)
      .populate('category', 'name slug');

    // Fallback — if no products match, return any 6 products
    if (products.length === 0) {
      products = await Product.find({ isActive: true })
        .limit(6)
        .populate('category', 'name slug');
    }

    // ── STEP 5: Return friendly reply + matching products ──
    res.json({
      reply:    intent.summary,
      products
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};