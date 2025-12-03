const express = require('express');
const paintingsRoutes = require('./routes/paintingsRoutes.js');
const paintingRoutes = require('./routes/paintingRoutes.js');
const artistsRoutes = require('./routes/artistsRoutes.js');
const galleriesRoutes = require('./routes/galleriesRoutes.js');

const app = express();

app.use('/api/paintings', paintingsRoutes);
app.use('/api/painting', paintingRoutes);
app.use('/api/artists', artistsRoutes);
app.use('/api/galleries', galleriesRoutes);

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
