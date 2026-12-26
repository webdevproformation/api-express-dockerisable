const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/api/health', (req, res) =>  
                res.json({ status: 'ok' }));

const server = app.listen(PORT, () =>
                console.log(`API sur le port ${PORT}`));

// Arrêt propre sur SIGTERM (docker stop)
process.on('SIGTERM', () => {
  console.log('SIGTERM reçu, arrêt…');
  server.close(() => process.exit(0));
});