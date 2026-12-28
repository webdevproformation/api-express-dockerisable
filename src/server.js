const express = require('express');
const os = require('os');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/api/health', (req, res) =>  
                res.json({ status: 'ok' }));

app.get('/api/etudiants', function(req, rep){
  const variable = 1 ; 
  const etudiants = [
    {id : 1 , nom : 'Alain'},
    {id : 2 , nom : 'Benois'},
    {id : 3 , nom : 'Céline'}
  ];
  rep.json(etudiants);
})

app.get("/api/info", (req, res) => {
    res.json({
        hostname: os.hostname()
    });
});

const server = app.listen(PORT, () =>
                console.log(`API sur le port ${PORT}`));

// Arrêt propre sur SIGTERM (docker stop)
process.on('SIGTERM', () => {
  console.log('SIGTERM reçu, arrêt…');
  server.close(() => process.exit(0));
});