const { Router } = require('express');
const { getArtists } = require('../handlers/handler.js')

const router = Router()

router.get('/', (req, res) => {
  const artists = getArtists();

  if (!artists) {
    res.json({ message: 'Error retrieving artists data' });
    return;
  } else {
    res.json(artists);
    return;
  }
});

router.get('/:country', (req, res) => {
  const artists = getArtists();

  if (!artists) {
    res.json({ message: 'Error retrieving artists data' });
    return;
  } 

  const country = req.params.country.toLowerCase().replaceAll(' ','');

  const countryArtists = artists.filter(a => a.Nationality.toLowerCase().replaceAll(' ','') === country);

  if (countryArtists.length === 0) {
    res.json({ message: 'No artists found with the given country'});
  } else {
    res.json(countryArtists);
  }
});

module.exports = router;