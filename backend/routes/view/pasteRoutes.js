const express = require('express');
const { viewPaste } = require('../../controllers/pasteController');

const router = express.Router();

// View paste (HTML)
router.get('/:id', viewPaste);

module.exports = router;