import express from 'express';
import { narudzbe, pizze } from '../data/data.js';

const router = express.Router();

router.post('/', (req, res) => {
    const { narucene_pizze, podaci_dostava } = req.body || {};

    if (!Array.isArray(narucene_pizze) || narucene_pizze.length === 0) {
        return res.status(400).json({ message: 'Nisu specificirane naručene pizze.' });
    }
    if (!podaci_dostava || ['prezime', 'adresa', 'telefon'].some(polje =>
        typeof podaci_dostava[polje] !== 'string' || !podaci_dostava[polje].trim())) {
        return res.status(400).json({ message: 'Unesite prezime, adresu i broj telefona za dostavu.' });
    }

    let ukupna_cijena = 0;
    for (const narucena of narucene_pizze) {
        if (!narucena || typeof narucena.naziv !== 'string' || typeof narucena.velicina !== 'string') {
            return res.status(400).json({ message: 'Svaka pizza mora imati naziv i veličinu.' });
        }
        const pizza = pizze.find(p => p.naziv.toLowerCase() === narucena.naziv.toLowerCase());
        if (!pizza) {
            return res.status(400).json({ message: `Pizza s nazivom '${narucena.naziv}' nije dostupna.` });
        }
        const velicina = narucena.velicina.toLowerCase();
        if (!Object.hasOwn(pizza.cijene, velicina)) {
            return res.status(400).json({ message: `Veličina '${narucena.velicina}' nije dostupna za pizzu '${narucena.naziv}'.` });
        }
        if (!Number.isInteger(narucena.kolicina) || narucena.kolicina < 1) {
            return res.status(400).json({ message: 'Količina mora biti pozitivan cijeli broj.' });
        }
        ukupna_cijena += pizza.cijene[velicina] * narucena.kolicina;
    }

    const nova_narudzba = {
        id: narudzbe.length + 1,
        narucene_pizze,
        ukupna_cijena: Number(ukupna_cijena.toFixed(2)),
        podaci_dostava
    };
    narudzbe.push(nova_narudzba);
    console.log('Primljena narudžba:', nova_narudzba);
    res.status(201).json({ message: 'Narudžba je uspješno poslana.', narudzba: nova_narudzba });
});

export default router;
