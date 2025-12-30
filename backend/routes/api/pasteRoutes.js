const express = require('express');
const { createPaste, fetchPaste } = require('../../controllers/pasteController');

const router = express.Router();

// Create paste
router.post('/', createPaste);

// Fetch paste (API)
router.get('/:id', fetchPaste);

module.exports = router;