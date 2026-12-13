# Vježba 4 – Zaposlenici

Iz direktorija `4-vjezba` pokreni:

```sh
npm ci
npm start
```

Poslužitelj radi na `http://127.0.0.1:3004`. Podaci su u `data/zaposlenici.json` i ostaju spremljeni nakon ponovnog pokretanja.

| Metoda | Ruta | Opis |
| --- | --- | --- |
| GET | `/zaposlenici` | Popis zaposlenika |
| GET | `/zaposlenici/:id` | Zaposlenik po ID-u |
| POST | `/zaposlenici` | Dodavanje zaposlenika |

Na popisu možeš kombinirati `pozicija`, `godine_staža_min`, `godine_staža_max` i `sortiraj_po_godinama` (`uzlazno` ili `silazno`). Granice staža su uključive. Ako filtri nemaju pogodaka, dobivaš prazno polje.

Primjer JSON tijela za POST:

```json
{
  "ime": "Tea",
  "prezime": "Jurić",
  "godine_staža": 2,
  "pozicija": "analitičar"
}
```

Poslužitelj dodjeljuje ID i vraća `201`. Neispravan zahtjev vraća `400`, a dohvat nepostojećeg ID-a `404`.

## Postman

- [Javno okruženje WA4 – Lokalno](https://www.postman.com/descent-module-cosmonaut-71927273-s-team/workspace/wa4-zaposlenici/environment/33739242-0c90abd7-6203-4163-b558-d548f3e4e9ee?action=share&creator=33739242)
- [Javna kolekcija WA4 – Zaposlenici](https://www.postman.com/descent-module-cosmonaut-71927273-s-team/workspace/wa4-zaposlenici/collection/33739242-055c82c1-9afe-4dff-bb98-a248400c2287)

U Postman Desktopu odaberi `WA4 - Lokalno` i pokreni kolekciju. Lokalni izvozi su u mapi [postman](postman). Svako pokretanje kolekcije dodaje jednog testnog zaposlenika u JSON datoteku.

[Snimke iz Postmana](postman/snimke) prikazuju primjere uspješnih poziva i grešaka.
