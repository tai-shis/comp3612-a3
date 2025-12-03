const { Router } = require('express');
const { getPaintings } = require('../handlers/handler.js');

const router = Router();

router.get('/', (req, res) => {
  const paintings = getPaintings();

  if (!paintings) {
    res.json({ message: 'Error retrieving paintings data' });
    return;
  } else {
    res.json(paintings);
    return;
  }
});

module.exports = router;