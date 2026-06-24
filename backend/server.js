
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config(); // read .env
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('API is running...');
});


app.use('/api/users', require('./routes/users'));
app.use('/api/invoices', require('./routes/invoices'))
const start = async () => {
    try {
        if (process.env.MONGO_URI) {
            await mongoose.connect(process.env.MONGO_URI, {
                useNewUrlParser: true,
                useUnifiedTopology: true
            });
            console.log('MongoDB connected ✔️');
        } else {
            console.log('MONGO_URI not set — skipping DB connection for now');
        }

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
};

start();
