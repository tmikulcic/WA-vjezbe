import express from 'express';
import { nekretnine } from './nekretnine.js';

const router = express.Router();
const ponude = [];
let sljedeciId = 1;

router.post('/', (req, res) => {
    const { id_nekretnine, ime_kupca, prezime_kupca, ponudjena_cijena, broj_telefona } = req.body || {};

    if (!Number.isInteger(id_nekretnine) || id_nekretnine < 1) {
        return res.status(400).json({ message: 'ID nekretnine mora biti pozitivan cijeli broj.' });
    }
    if ([ime_kupca, prezime_kupca, broj_telefona].some(podatak =>
        typeof podatak !== 'string' || !podatak.trim()) ||
        !Number.isFinite(ponudjena_cijena) || ponudjena_cijena <= 0) {
        return res.status(400).json({ message: 'Pošaljite ime, prezime, broj telefona i pozitivnu ponuđenu cijenu.' });
    }
    if (!nekretnine.some(nekretnina => nekretnina.id === id_nekretnine)) {
        return res.status(404).json({ message: 'Nekretnina za ovu ponudu nije pronađena.' });
    }

    const ponuda = { id: sljedeciId++, id_nekretnine, ime_kupca, prezime_kupca, ponudjena_cijena, broj_telefona };
    ponude.push(ponuda);
    res.status(201).json(ponuda);
});

export default router;
