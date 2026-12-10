const express = require('express');
const apiRoutes = require('./routes/api.routes');
// const { notFound, errorHandler } = require('./middlewares/error.middleware');

const app = express();

// Permet à Express de lire les corps de requête envoyés au format JSON.
app.use(express.json());

// Toutes les routes de l'API sont regroupées dans un seul routeur.
app.use('/api', apiRoutes);

// app.use(notFound);
// app.use(errorHandler);

module.exports = app;