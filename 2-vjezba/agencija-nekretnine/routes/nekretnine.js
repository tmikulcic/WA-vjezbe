import express from 'express';

const router = express.Router();

export const nekretnine = [
    { id: 1, naziv: 'Stan u Puli', opis: 'Stan blizu centra.', cijena: 150000, lokacija: 'Pula', broj_soba: 2, povrsina: 55 },
    { id: 2, naziv: 'Kuća u Rovinju', opis: 'Kuća s vrtom.', cijena: 320000, lokacija: 'Rovinj', broj_soba: 4, povrsina: 120 }
];
let sljedeciId = 3;
const polja = ['naziv', 'opis', 'cijena', 'lokacija', 'broj_soba', 'povrsina'];

// Ista provjera podataka koristi se za POST, PUT i PATCH.
function ispravnaNekretnina(podaci) {
    return ['naziv', 'opis', 'lokacija'].every(polje =>
        typeof podaci[polje] === 'string' && podaci[polje].trim()) &&
        Number.isFinite(podaci.cijena) && podaci.cijena >= 0 &&
        Number.isInteger(podaci.broj_soba) && podaci.broj_soba >= 0 &&
        Number.isFinite(podaci.povrsina) && podaci.povrsina > 0;
}

router.param('id', (req, res, next, id) => {
    if (!Number.isInteger(Number(id)) || Number(id) < 1) {
        return res.status(400).json({ message: 'ID nekretnine mora biti pozitivan cijeli broj.' });
    }
    next();
});

router.get('/', (req, res) => {
    res.status(200).json(nekretnine);
});

router.get('/:id', (req, res) => {
    const nekretnina = nekretnine.find(nekretnina => nekretnina.id === Number(req.params.id));
    if (!nekretnina) {
        return res.status(404).json({ message: 'Nekretnina nije pronađena.' });
    }
    res.status(200).json(nekretnina);
});

router.post('/', (req, res) => {
    const podaci = req.body || {};
    if (!ispravnaNekretnina(podaci)) {
        return res.status(400).json({ message: 'Pošaljite naziv, opis, lokaciju, nenegativnu cijenu i cijeli broj soba te pozitivnu površinu.' });
    }

    const nekretnina = { id: sljedeciId++ };
    for (const polje of polja) nekretnina[polje] = podaci[polje];
    nekretnine.push(nekretnina);
    res.status(201).json(nekretnina);
});

router.put('/:id', (req, res) => {
    const index = nekretnine.findIndex(nekretnina => nekretnina.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: 'Nekretnina nije pronađena.' });
    }
    const podaci = req.body || {};
    if (!ispravnaNekretnina(podaci)) {
        return res.status(400).json({ message: 'Za PUT pošaljite sve podatke. Tekst ne smije biti prazan, cijena i broj soba ne smiju biti negativni, a površina mora biti pozitivna.' });
    }

    const nekretnina = { id: Number(req.params.id) };
    for (const polje of polja) nekretnina[polje] = podaci[polje];
    nekretnine[index] = nekretnina;
    res.status(200).json(nekretnina);
});

router.patch('/:id', (req, res) => {
    const index = nekretnine.findIndex(nekretnina => nekretnina.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: 'Nekretnina nije pronađena.' });
    }
    const podaci = req.body || {};
    if (!polja.some(polje => podaci[polje] !== undefined)) {
        return res.status(400).json({ message: 'Pošaljite barem jedan podatak za izmjenu.' });
    }

    const izmijenjena = { ...nekretnine[index] };
    for (const polje of polja) {
        if (podaci[polje] !== undefined) izmijenjena[polje] = podaci[polje];
    }
    if (!ispravnaNekretnina(izmijenjena)) {
        return res.status(400).json({ message: 'Podaci za izmjenu nisu ispravni. Provjerite tekst, cijenu, broj soba i površinu.' });
    }

    nekretnine[index] = izmijenjena;
    res.status(200).json(izmijenjena);
});

router.delete('/:id', (req, res) => {
    const index = nekretnine.findIndex(nekretnina => nekretnina.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: 'Nekretnina nije pronađena.' });
    }
    nekretnine.splice(index, 1);
    res.status(200).json({ message: 'Nekretnina uspješno obrisana.' });
});

export default router;
