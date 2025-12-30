const Paste = require('../models/Paste');

const getCurrentTime = (req) => {
  if (process.env.TEST_MODE === '1' && req.headers['x-test-now-ms']) {
    return new Date(Number(req.headers['x-test-now-ms']));
  }
  return new Date();
};

const createPaste = async (req, res) => {
  try {
    const { content, ttl_seconds, max_views } = req.body;

    // Validation
    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'Content is required and cannot be empty' });
    }

    if (ttl_seconds !== undefined && (!Number.isInteger(ttl_seconds) || ttl_seconds < 1)) {
      return res.status(400).json({ error: 'ttl_seconds must be an integer >= 1' });
    }

    if (max_views !== undefined && (!Number.isInteger(max_views) || max_views < 1)) {
      return res.status(400).json({ error: 'max_views must be an integer >= 1' });
    }

    const paste = new Paste({
      content,
      expiresAt: ttl_seconds ? new Date(Date.now() + ttl_seconds * 1000) : null,
      maxViews: max_views ?? null,
      viewCount: 0
    });

    await paste.save();

    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;

    res.status(201).json({
      id: paste._id.toString(),
      url: `${baseUrl}/p/${paste._id}`
    });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

const fetchPaste = async (req, res) => {
  try {
    const { id } = req.params;
    const now = getCurrentTime(req);

    // 1️⃣ Fetch paste first
    const paste = await Paste.findById(id);

    if (
      !paste ||
      (paste.expiresAt && paste.expiresAt <= now) ||
      (paste.maxViews !== null && paste.viewCount >= paste.maxViews)
    ) {
      return res.status(404).json({ error: 'Paste not found' });
    }

    // 2️⃣ Increment viewCount AFTER validation
    paste.viewCount += 1;
    await paste.save();

    res.json({
      content: paste.content,
      remaining_views:
        paste.maxViews !== null
          ? Math.max(paste.maxViews - paste.viewCount, 0)
          : null,
      expires_at: paste.expiresAt ? paste.expiresAt.toISOString() : null
    });
  } catch {
    res.status(404).json({ error: 'Paste not found' });
  }
};

const viewPaste = async (req, res) => {
  try {
    const { id } = req.params;
    const now = getCurrentTime(req);

    const paste = await Paste.findOne({
      _id: id,
      $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }],
      $or: [{ maxViews: null }, { viewCount: { $lt: '$maxViews' } }]
    });

    if (!paste) {
      return res.status(404).send(
        '<h1>404 - Paste Not Found</h1>'
      );
    }

    // Safe HTML rendering
    const safeContent = paste.content
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    res.send(`<!DOCTYPE html>
<html>
<head>
  <title>Paste</title>
  <style>
    body { font-family: monospace; margin: 20px; }
    pre { white-space: pre-wrap; word-wrap: break-word; }
  </style>
</head>
<body>
  <pre>${safeContent}</pre>
</body>
</html>`);
  } catch {
    res.status(404).send('<h1>404 - Paste Not Found</h1>');
  }
};

module.exports = {
  createPaste,
  fetchPaste,
  viewPaste
};