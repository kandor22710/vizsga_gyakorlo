
require('dotenv').config();

const zenekarRoutes = require('./routes/zenekarRoutes');
const express = require('express');
const cors = require('cors');


const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', zenekarRoutes);


// Szerver indítása
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`A szerver fut: http://localhost:${PORT}`);
});
