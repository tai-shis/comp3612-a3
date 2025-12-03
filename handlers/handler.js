const fs = require('fs');
const path = require('path');

const paintingsFile = `../data/${process.env.PAINTINGS_DATA}`;
const paintingsPath = path.join(__dirname, paintingsFile);

const artistsFile = `../data/${process.env.ARTISTS_DATA}`;
const artistsPath = path.join(__dirname, artistsFile);

const galleriesFile = `../data/${process.env.GALLERIES_DATA}`;
const galleriesPath = path.join(__dirname, galleriesFile);

function getPaintings() {
  return JSON.parse(fs.readFileSync(paintingsPath, 'utf-8'));
}

function getArtists() {
  return JSON.parse(fs.readFileSync(artistsPath, 'utf8'));
}

function getGalleries() {
  return JSON.parse(fs.readFileSync(galleriesPath, 'utf8'))
}

module.exports = {
  getPaintings,
  getArtists,
  getGalleries
};