import express from 'express';
import { pizze } from '../data/data.js';

const router = express.Router();

router.get('/', (req, res) => {
    res.status(200).json(pizze);
});

router.get('/:naziv', (req, res) => {
    const pizza = pizze.find(p => p.naziv.toLowerCase() === req.params.naziv.toLowerCase());
    if (!pizza) {
        return res.status(404).json({ message: `Pizza s nazivom '${req.params.naziv}' nije pronađena.` });
    }
    res.status(200).json(pizza);
});

export default router;
