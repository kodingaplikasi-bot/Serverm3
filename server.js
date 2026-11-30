const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;

// Biar UptimeRobot ping, server tak tidur
app.get('/', (req, res) => {
  res.json({ status: 'M3CAR SERVER UNIVERSAL AKTIF 24 JAM', waktu: new Date().toISOString(), pesan: 'Boleh tampung apa saja' });
});
app.get('/ping', (req, res) => res.send('OK'));

// Tampung semua API Bos akan datang - tak perlu ubah server lagi
app.all('/api/*', (req, res) => {
  res.json({ sukses: true, pesan: 'API M3CAR jalan', method: req.method, path: req.path, data: req.body });
});

// Tampung semua halaman web Bos akan datang
app.get('*', (req, res) => {
  if (fs.existsSync(path.join(__dirname, 'public', 'index.html'))) {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  } else {
    res.json({ info: 'Server M3CAR siap. Sila upload aplikasi Bos di folder public' });
  }
});

app.listen(PORT, () => console.log('M3CAR Universal jalan di ' + PORT));
