const express = require('express');
const router = express.Router();

// Mock data (we will replace this with DB calls later)
const sparklineData = Array.from({ length: 10 }, () => ({ value: Math.floor(Math.random() * 100) }));

const mockMetrics = {
  aiVisibility: [
    { label: "Overall Visibility", value: "84%", trend: "+12%" },
    { label: "Total Mentions", value: "1,240", trend: "+5%" },
    { label: "Cited Pages", value: "312", trend: "+18%" },
    { label: "ChatGPT Score", value: "92/100", subValue: "High Authority" },
    { label: "Google AI Overview", value: "78/100", subValue: "Medium Auth" },
    { label: "Gemini Score", value: "85/100", subValue: "High Auth", chartData: sparklineData }
  ],
  traditionalSeo: [
    { label: "Authority Score", value: "45", subValue: "Semrush Rank 1.2M" },
    { label: "Organic Traffic", value: "12.5K", trend: "+8%" },
    { label: "Organic Keywords", value: "4,200", trend: "+2%" },
    { label: "Paid Keywords", value: "0", subValue: "Paid Traffic 0" },
    { label: "Ref. Domains", value: "850", trend: "+1.5%", subValue: "Backlinks 4.5K" }
  ]
};

router.get('/dashboard', (req, res) => {
  res.json(mockMetrics);
});

module.exports = router;
