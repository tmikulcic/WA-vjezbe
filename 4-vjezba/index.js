import express from 'express';
import { readFile, rename, writeFile } from 'node:fs/promises';

const app = express();
const port = Number(process.env.PORT) || 3004;
const datoteka = new URL('./data/zaposlenici.json', import.meta.url);
const privremenaDatoteka = new URL('./data/zaposlenici.json.tmp', import.meta.url);
let zadnjiUpis = Promise.resolve();

app.use(express.json());

async function ucitajZaposlenike() {
    return JSON.parse(await readFile(datoteka, 'utf8'));
}

function neprazanTekst(vrijednost) {
    return typeof vrijednost === 'string' && vrijednost.trim().length > 0;
}

function brojIzURLa(vrijednost) {
    if (typeof vrijednost !== 'string' || !/^\d+$/.test(vrijednost)) return NaN;
    const broj = Number(vrijednost);
    return Number.isSafeInteger(broj) ? broj : NaN;
}

app.get('/zaposlenici', async (req, res) => {
    const { pozicija, sortiraj_po_godinama: smjer, godine_staža_min, godine_staža_max } = req.query;
    const min = godine_staža_min === undefined ? 0 : brojIzURLa(godine_staža_min);
    const max = godine_staža_max === undefined ? Infinity : brojIzURLa(godine_staža_max);

    if (Number.isNaN(min) || Number.isNaN(max) || min > max) {
        return res.status(400).json({ message: 'Granice staža moraju biti nenegativni cijeli brojevi, uz min ≤ max.' });
    }
    if (pozicija !== undefined && !neprazanTekst(pozicija)) {
        return res.status(400).json({ message: 'Pozicija mora biti neprazan tekst.' });
    }
    if (smjer !== undefined && smjer !== 'uzlazno' && smjer !== 'silazno') {
        return res.status(400).json({ message: 'Smjer sortiranja mora biti uzlazno ili silazno.' });
    }

    const zaposlenici = await ucitajZaposlenike();
    const trazenaPozicija = pozicija?.trim().toLowerCase();
    const rezultat = zaposlenici.filter(zaposlenik =>
        (!trazenaPozicija || zaposlenik.pozicija.toLowerCase() === trazenaPozicija) &&
        zaposlenik.godine_staža >= min && zaposlenik.godine_staža <= max
    );
    if (smjer === 'uzlazno') rezultat.sort((a, b) => a.godine_staža - b.godine_staža);
    if (smjer === 'silazno') rezultat.sort((a, b) => b.godine_staža - a.godine_staža);
    res.json(rezultat);
});

app.get('/zaposlenici/:id', async (req, res) => {
    const id = brojIzURLa(req.params.id);
    if (Number.isNaN(id) || id === 0) {
        return res.status(400).json({ message: 'ID mora biti pozitivan cijeli broj.' });
    }
    const zaposlenici = await ucitajZaposlenike();
    const zaposlenik = zaposlenici.find(zaposlenik => zaposlenik.id === id);
    if (!zaposlenik) {
        return res.status(404).json({ message: 'Zaposlenik nije pronađen.' });
    }
    res.json(zaposlenik);
});

app.post('/zaposlenici', async (req, res) => {
    const { ime, prezime, godine_staža, pozicija } = req.body ?? {};
    if (![ime, prezime, pozicija].every(neprazanTekst) ||
        !Number.isSafeInteger(godine_staža) || godine_staža < 0) {
        return res.status(400).json({ message: 'Pošaljite ime, prezime, poziciju i nenegativan cijeli broj godina staža.' });
    }

    // Upisi idu redom kako istodobni zahtjevi ne bi dobili isti ID.
    const upis = zadnjiUpis.then(async () => {
        const zaposlenici = await ucitajZaposlenike();
        const id = Math.max(0, ...zaposlenici.map(zaposlenik => zaposlenik.id)) + 1;
        const novi = { id, ime: ime.trim(), prezime: prezime.trim(), godine_staža, pozicija: pozicija.trim() };
        zaposlenici.push(novi);
        await writeFile(privremenaDatoteka, JSON.stringify(zaposlenici, null, 2) + '\n');
        await rename(privremenaDatoteka, datoteka);
        return novi;
    });
    zadnjiUpis = upis.catch(() => {});
    res.status(201).json(await upis);
});

app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Tijelo zahtjeva mora biti valjan JSON.' });
    }
    console.error(err);
    res.status(err.status || 500).json({ message: 'Zahtjev nije moguće obraditi.' });
});

app.listen(port, '127.0.0.1', () => {
    console.log(`WA4 poslužitelj radi na http://127.0.0.1:${port}`);
});
