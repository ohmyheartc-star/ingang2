module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { prompt, allowedPlatforms } = req.body;
    return res.status(200).json({
      summary: "공식 인강 수색 결과",
      courses: []
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};