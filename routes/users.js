const express = require('express');
const router = express.Router();

// example user route
router.get('/', (req, res) => {
  res.json({ users: [] });
});

module.exports = router;