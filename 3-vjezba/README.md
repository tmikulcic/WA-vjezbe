# Vježba 3 - Pizza Express

Jednostavna Vue/Express aplikacija prema PDF uputama. Podaci o pizzama i narudžbama čuvaju se u memoriji (ponovnim pokretanjem poslužitelja narudžbe se brišu).

## Pokretanje

U jednom terminalu, iz direktorija `3-vjezba`:

```sh
cd pizza-express
npm install
npm start
```

U drugom terminalu, iz direktorija `3-vjezba`:

```sh
cd pizza-vue
npm install
npm run dev
```

Aplikacija: http://localhost:5173

Poslužitelj: http://localhost:3000

## Implementirano

- Dohvat i prikaz svih pet pizza, sastojaka i cijena.
- Odabir veličine i količine, dodavanje u košaricu i izračun cijene svake stavke.
- Unos i validacija prezimena, adrese i telefona za dostavu.
- Uklanjanje pojedinačnih stavki iz košarice.
- Slanje narudžbe pomoću Axiosa; cijenu ponovno računa Express.
- Poruke o uspjehu i greškama iz Express odgovora prikazuju se u aplikaciji.
- Vue Router stranica `/pizze/:naziv` dohvaća detalje s poslužitelja i ima poveznicu za povratak.
- Zatvaranje odabira pomoću gumba × ili tipke Escape ne briše košaricu.

## Endpointovi

| Metoda | Putanja | Svrha |
| --- | --- | --- |
| GET | `/` | Pozdrav poslužitelja |
| GET | `/pizze` | Sve pizze |
| GET | `/pizze/:naziv` | Detalji pizze, 404 za nepoznati naziv |
| POST | `/narudzbe` | Nova narudžba, 201 za uspjeh ili 400 za neispravne podatke |

## Postman i predaja

Javni workspace za predaju:

https://www.postman.com/descent-module-cosmonaut-71927273-s-team/workspace/wa-vjezba-3-pizza-express

Kolekcija svih endpointova:

https://www.postman.com/descent-module-cosmonaut-71927273-s-team/workspace/wa-vjezba-3-pizza-express/collection/33739242-12b392a1-6547-4ec7-9b78-cb23ffe9b83b

Javno environment okruženje `WA3 - Lokalno`:

https://www.postman.com/descent-module-cosmonaut-71927273-s-team/workspace/wa-vjezba-3-pizza-express/environment/33739242-93a7ccb3-dbbc-4a89-880e-eb2d42292ad9

Lokalne kopije za uvoz nalaze se u `postman/`. Kolekcija koristi varijablu `baseUrl` s vrijednošću `http://localhost:3000`. Prije slanja zahtjeva pokrenuti Express. Javno je Postman okruženje; sam Express radi lokalno i nije objavljen na internetu.

Postman CLI instaliran je lokalno u zanemareni direktorij `.tools` (verzija 1.93.0). Iz direktorija `3-vjezba`:

```sh
./.tools/node_modules/.bin/postman --version
./.tools/node_modules/.bin/postman collection run postman/Pizza-Express.postman_collection.json -e postman/WA3-Lokalno.postman_environment.json
```

Ponovna instalacija CLI-ja, ako se projekt preuzima na drugo računalo:

```sh
npm install --prefix .tools postman-cli
```

Provjereno: svih 11 zahtjeva i 16 Postman provjera prolazi, kao i `npm run build` u `pizza-vue`.

## Javno Postman okruženje

Javno Postman okruženje za Vježbu 3 - Pizza Express sa svim definiranim endpointovima aplikacije i pripadajućim testovima:

https://www.postman.com/descent-module-cosmonaut-71927273-s-team/workspace/wa-vjezba-3-pizza-express

