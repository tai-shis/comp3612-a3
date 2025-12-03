const { Router } = require('express');
const { getGalleries } = require('../handlers/handler.js')

const router = Router()

router.get('/', (req, res) => {
  const galleries = getGalleries();

  if (!galleries) {
    res.json({ message: 'Error retrieving galleries data' });
    return;
  } else {
    res.json(galleries);
    return;
  }
});

router.get('/:country', (req, res) => {
  const galleries = getGalleries();

  if (!galleries) {
    res.json({ message: 'Error retrieving galleries data' });
    return;
  } 

  const country = req.params.country.toLowerCase().replaceAll(' ','');

  const countryGalleries = galleries.filter(g => g.GalleryCountry.toLowerCase().replaceAll(' ','') === country);

  if (countryGalleries.length === 0) {
    res.json({ message: 'No galleries found with the given country'});
  } else {
    res.json(countryGalleries);
  }
});

module.exports = router;