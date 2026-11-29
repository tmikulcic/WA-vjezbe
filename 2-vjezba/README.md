# Vježba 2 – Poslužitelj za nekretnine

Samostalni zadatak za Vježbu 2. Express čuva podatke u memoriji, pa se resetiraju nakon ponovnog pokretanja poslužitelja.

## Pokretanje

Iz foldera `2-vjezba`:

```bash
cd agencija-nekretnine
npm ci
npm start
```

Poslužitelj radi na `http://localhost:3001`. Popis nekretnina možeš otvoriti na [GET /nekretnine](http://localhost:3001/nekretnine).

## HTTP rute

| Metoda | Ruta | Što radi |
| --- | --- | --- |
| GET | `/nekretnine` | Dohvaća sve nekretnine |
| GET | `/nekretnine/:id` | Dohvaća jednu nekretninu |
| POST | `/nekretnine` | Dodaje nekretninu |
| PUT | `/nekretnine/:id` | Mijenja sve podatke nekretnine |
| PATCH | `/nekretnine/:id` | Mijenja pojedine podatke nekretnine |
| DELETE | `/nekretnine/:id` | Briše nekretninu |
| POST | `/ponude` | Dodaje ponudu za postojeću nekretninu |

Primjer tijela za `POST /nekretnine` i `PUT /nekretnine/1`:

```json
{
  "naziv": "Stan u Medulinu",
  "opis": "Stan s balkonom.",
  "cijena": 180000,
  "lokacija": "Medulin",
  "broj_soba": 3,
  "povrsina": 70
}
```

Za `PATCH /nekretnine/1` dovoljno je poslati npr. `{ "cijena": 175000 }`.

Primjer tijela za `POST /ponude`:

```json
{
  "id_nekretnine": 1,
  "ime_kupca": "Ana",
  "prezime_kupca": "Anić",
  "ponudjena_cijena": 170000,
  "broj_telefona": "0912345678"
}
```

ID nove nekretnine ili ponude dodjeljuje poslužitelj. Pri izmjeni se ID uzima iz URL-a. Cijena i broj soba ne smiju biti negativni, broj soba mora biti cijeli broj, a površina i ponuđena cijena moraju biti pozitivne. Brojevi se šalju kao JSON brojevi, a telefon kao tekst.

## Isprobavanje u Postmanu

1. Pokreni poslužitelj.
2. Otvori [workspace WA2 – Nekretnine](https://www.postman.com/workspace/WA2---Nekretnine~f701e417-a369-4813-bbec-9a7296bf87d2) ili uvezi [kolekciju](postman/WA2-Nekretnine.postman_collection.json) u Postman.
3. Za cijelu kolekciju odaberi **Run collection**. Svaki zahtjev provjerava očekivani status.

Zahtjevi uključuju uspješne primjere i pogreške: `200` za dohvat, izmjenu i brisanje, `201` za dodavanje, `400` za neispravne podatke i `404` za nepostojeći resurs.

Kolekciju pokreni na svježe pokrenutom poslužitelju jer zahtjevi dodaju, mijenjaju i brišu podatke.

[Snimke zaslona](postman/snimke) prikazuju svih sedam ruta te primjere odgovora `400` i `404`.
