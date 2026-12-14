require('dotenv').config();

const express = require('express');
const cors = require('cors');
const zenekarRoutes = require('./routes/zenekarRoutes_temp');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', zenekarRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`A szerver fut: http://localhost:${PORT}`);
});