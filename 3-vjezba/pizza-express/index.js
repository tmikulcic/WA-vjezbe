import express from 'express';
import cors from 'cors';
import pizzeRouter from './routes/pizze.js';
import narudzbeRouter from './routes/narudzbe.js';

const app = express();
const PORT = 3000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Dobrodošli u Pizza Express poslužitelj!');
});

app.use('/pizze', pizzeRouter);
app.use('/narudzbe', narudzbeRouter);

app.use((err, req, res, next) => {
    res.status(err.status || 500).json({ message: 'Zahtjev nije moguće obraditi. Provjerite JSON podatke.' });
});

app.listen(PORT, () => {
    console.log(`Pizza poslužitelj sluša na http://localhost:${PORT}`);
});
