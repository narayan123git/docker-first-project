const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB using the Docker network hostname
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/queries';
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Define a simple Schema for a student's question
const QuerySchema = new mongoose.Schema({
  text: String,
  date: { type: Date, default: Date.now }
});
const QueryModel = mongoose.model('Query', QuerySchema);

// API Routes
app.get('/api/queries', async (req, res) => {
  const queries = await QueryModel.find().sort({ date: -1 });
  res.json(queries);
});

app.post('/api/queries', async (req, res) => {
  const newQuery = new QueryModel({ text: req.body.text });
  await newQuery.save();
  res.json(newQuery);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));