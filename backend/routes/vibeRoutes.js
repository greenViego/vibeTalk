const express = require('express');
const router = express.Router();
const vibeController = require('../controllers/vibeController');

// 1. Analyze Vibe Route
// This takes a message and returns the scores (Warmth, Aggression, etc.)
router.post('/analyze', vibeController.analyzeMessage);

// 2. Message Improver Route
// This takes a rough message and returns a polished version
router.post('/improve', vibeController.improveMessage);

// 3. Perspective Switcher Route
// This specifically analyzes how a "Boss" vs "Friend" would see the text
router.post('/perspective', vibeController.checkPerspective);

module.exports = router;