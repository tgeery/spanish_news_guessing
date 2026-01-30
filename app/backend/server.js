const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Enable CORS for frontend requests
app.use(cors());
app.use(express.json());

// Read the translate_output.json file
let newsData = {};

try {
  const filePath = path.join(__dirname, '../../data/translate_output.json');
  const fileContent = fs.readFileSync(filePath, 'utf8');
  newsData = JSON.parse(fileContent);
  console.log('Successfully loaded translate_output.json');
} catch (error) {
  console.error('Error reading translate_output.json:', error.message);
}

// GET /news/random - Return a random news item
app.get('/news/random', (req, res) => {
  const keys = Object.keys(newsData);
  
  if (keys.length === 0) {
    return res.status(404).json({ error: 'No news items available' });
  }
  
  // Select a random key
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  const randomItem = newsData[randomKey];
  
  // Return the item with its ID
  res.json({
    id: randomKey,
    ...randomItem
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
