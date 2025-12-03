const { Router } = require('express');
const { getPaintings } = require('../handlers/handler.js');

const router = Router();

router.get('/:id', (req, res) => {
  const paintings = getPaintings();
  if (!paintings) {
    res.json({ message: 'Error retrieving paintings data' });
    return;
  }

  const painting = paintings.find(p => p.paintingID === parseInt(req.params.id, 10));

  if (!painting) {
    res.status(404).json({ message: 'Painting not found' });
  } else {
    res.json(painting);
  }
});

router.get('/gallery/:id', (req, res) => {
  const paintings = getPaintings();
  if (!paintings) {
    res.json({ message: 'Error retrieving paintings data' });
    return;
  }

  const galleryPaintings = paintings.filter(p => p.gallery.galleryID === parseInt(req.params.id, 10));

  if (galleryPaintings.length === 0) {
    res.status(404).json({ message: 'No paintings found for this gallery' });
  } else {
    res.json(galleryPaintings);
  }
});

router.get('/artist/:id', (req, res) => {
  const paintings = getPaintings();
  if (!paintings) {
    res.json({ message: 'Error retrieving paintings data' });
    return;
  }

  const artistPaintings = paintings.filter(p => p.artist.artistID === parseInt(req.params.id, 10));

  if (artistPaintings.length === 0) {
    res.status(404).json({ message: 'No paintings found for this artist' });
  } else {
    res.json(artistPaintings);
  }
});

router.get('/year/:min/:max', (req, res) => {
  const paintings = getPaintings();
  if (!paintings) {
    res.json({ message: 'Error retrieving paintings data' });
    return;
  }

  const minYear = parseInt(req.params.min, 10);
  const maxYear = parseInt(req.params.max, 10);

  const yearPaintings = paintings.filter(p => p.yearOfWork >= minYear && p.yearOfWork <= maxYear);
  
  if (yearPaintings.length === 0) {
    res.status(404).json({ message: 'No paintings found for this year range' });
  } else {
    res.json(yearPaintings);
  }
});

router.get('/title/:text', (req, res) => {
  const paintings = getPaintings();
  if (!paintings) {
    res.json({ message: 'Error retrieving paintings data' });
    return;
  }

  const searchText = req.params.text.toLowerCase();

  const titlePaintings = paintings.filter(p => p.title.toLowerCase().includes(searchText));

  if (titlePaintings.length === 0) {
    res.status(404).json({ message: 'No paintings found matching this title.' });
  } else {
    res.json(titlePaintings);
  }
});

router.get('/color/:name', (req, res) => {
  const paintings = getPaintings();
  if (!paintings) {
    res.json({ message: 'Error retrieving paintings data' });
    return;
  }

  const colorName = req.params.name.toLowerCase().replaceAll(' ','');

  const colorPaintings = paintings.filter(p => 
    p.details.annotation.dominantColors.some(c => c.name.toLowerCase().replaceAll(' ','') === colorName)
  );

  if (colorPaintings.length === 0) {
    res.status(404).json({ message: 'No paintings found with this color.' });
  } else {
    res.json(colorPaintings);
  }
});

module.exports = router;