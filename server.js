// WiFi Zone - Serveur
const express = require('express');
const app = express();
app.use(express.json());
const PORT = 3000;
const FEDAPAY_KEY = 'TA_CLE_ICI';

app.get('/', (req, res) => {
  res.send('Serveur WiFi OK');
});

app.post('/payer', (req, res) => {
  const { phone, montant } = req.body;
  console.log('Paiement de ' + phone);
  console.log('Montant : ' + montant);
  res.json({ ok: true, message: 'Paiement recu' });
});

app.listen(PORT, () => {
  console.log('Serveur sur port ' + PORT);
});
