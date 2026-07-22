const express= require('express');
const path = require("path");
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/uploads',express.static(path.join(__dirname, '../uploads')));
app.get('/', (req, res) => {
    res.status(200).json({ message: 'API is running...' });
});
app.use('/api/jewel', require('./routes/jewel.routes'));
app.use('/api/auth', require('./routes/auth.routes'));

module.exports = app;