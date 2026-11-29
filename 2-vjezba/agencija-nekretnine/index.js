import express from 'express';
import nekretnineRouter from './routes/nekretnine.js';
import ponudeRouter from './routes/ponude.js';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(express.json());
app.use('/nekretnine', nekretnineRouter);
app.use('/ponude', ponudeRouter);

app.listen(PORT, () => {
    console.log(`Agencija radi na http://localhost:${PORT}`);
});
