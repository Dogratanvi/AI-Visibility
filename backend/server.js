const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const metricsRoutes = require('./routes/metrics');
const keywordsRoutes = require('./routes/keywords');
const competitorsRoutes = require('./routes/competitors');

app.use('/api/metrics', metricsRoutes);
app.use('/api/keywords', keywordsRoutes);
app.use('/api/competitors', competitorsRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'ai-visibility-api' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
