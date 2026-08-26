'use strict';

const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.status(200).send('Hello World');
});

app.get('/data', (req, res) => {
  res.status(200).json({
    name: 'test',
    value: 1,
  });
});

module.exports = app;