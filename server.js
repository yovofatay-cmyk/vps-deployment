const express = require('express');
const app = express();
app.use(express.json());

const PLANS = {
  "100":  { price: 100,  uptime: "3h",  validity: "6h",  profile: "6h",  label: "100F - 3h, valable 6h" },
  "150":  { price: 150,  uptime: "6h",  validity: "8h",  profile: "6h",  label: "150F - 6h, valable 8h" },
  "200":  { price: 200,  uptime: "24h", validity: "1d",  profile: "24h", label: "200F - 24h, valable 1 jour" },
  "300":  { price: 300,  uptime: "48h", validity: "2d",  profile: "48h", label: "300F - 48h, valable 2 jours" },
  "500":  { price: 500,  uptime: "3d",  validity: "3d",  profile: "3d",  label: "500F - 3 jours" },
  "1000": { price: 1000, uptime: "7d",  validity: "7d",  profile: "7d",  label: "1000F - 7 jours" },
  "1500": { price: 1500, uptime: "15d", validity: "15d", profile: "15d", label: "1500F - 15 jours" },
  "3000": { price: 3000, uptime: "30d", validity: "30d", profile: "30d", label: "3000F - 30 jours" }
};

const MIKROTIK = {
  host: "12.12.12.254",
  port: 8729,
  user: "fedapay-api"
};

app.get('/', (req, res) => {
  res.json({ status: "OK", message: "Wifi Zone en ligne", plans: PLANS });
});

app.get('/plans', (req, res) => {
  res.json(PLANS);
});

app.post('/fedapay-webhook', (req, res) => {
  console.log("Paiement recu:", req.body);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Serveur sur port " + PORT));
