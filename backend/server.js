const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');

function readJson(filename) {
  const fullPath = path.join(DATA_DIR, filename);
  const raw = fs.readFileSync(fullPath, 'utf8');
  return JSON.parse(raw);
}

function filterByYear(items, year) {
  const y = Number(year);
  return items.filter((item) => Number(item.year) === y);
}

app.get('/api/news/:year', (req, res) => {
  try {
    const data = readJson('news.json');
    return res.json(filterByYear(data, req.params.year));
  } catch (err) {
    return res.status(500).json({ error: 'Failed to read news data' });
  }
});

app.get('/api/music/:year', (req, res) => {
  try {
    const data = readJson('music.json');
    return res.json(filterByYear(data, req.params.year));
  } catch (err) {
    return res.status(500).json({ error: 'Failed to read music data' });
  }
});

app.get('/api/media/:year', (req, res) => {
  try {
    const data = readJson('media.json');
    return res.json(filterByYear(data, req.params.year));
  } catch (err) {
    return res.status(500).json({ error: 'Failed to read media data' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});


