const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/tasks', require('./tasks'));

router.get('/', (req, res) => res.json({ ok: true, version: 'v1' }));

module.exports = router;
