# Popotnik

Popotnik je spletna aplikacija za načrtovanje dopustov. Uporabnik prebrska destinacije
(gore, morje, mesta, narava), si ogleda podrobnosti posamezne destinacije z aktivnostmi in
ceno nastanitve ter doda ali uredi svoje destinacije. Ta različica vsebuje samo frontend s
testnimi podatki; povezava z bazo pride v naslednji vaji.

Avtor: Mark Repnik, 4. letnik

## Ciljni uporabniki

Mladi, ki sami ali s prijatelji načrtujejo krajši dopust ali izlet in želijo na enem mestu
najti destinacijo, aktivnosti in nastanitev.

## Načrtovane funkcionalnosti

- Pregled destinacij z iskanjem po nazivu ali državi in filtriranjem po kategoriji
- Podrobnosti destinacije: opis, aktivnosti, cena nastanitve, ocena
- Dodajanje in urejanje destinacij
- Registracija in prijava uporabnikov
- Shranjevanje priljubljenih destinacij in načrta dopusta (po povezavi z bazo)
- Vremenska napoved za destinacijo (zunanji API)

## Strani

| Pot | Stran |
|-----|-------|
| `/` | Domača stran |
| `/destinacije` | Seznam destinacij z iskanjem in filtrom |
| `/destinacije/:id` | Podrobnosti destinacije (dinamična pot) |
| `/destinacije/nova` | Obrazec za dodajanje destinacije |
| `/destinacije/:id/uredi` | Obrazec za urejanje destinacije |
| `/prijava` | Prijava |
| `/registracija` | Registracija |
| `*` | Stran 404 |

## Struktura projekta

```
src/
├── assets/       ilustracije (lastne SVG slike)
├── components/   ponovno uporabne komponente (Gumb, Kartica, VnosnoPolje …)
├── data/         testni podatki (destinacije.js)
├── layouts/      skupna postavitev (Layout.jsx)
├── pages/        strani aplikacije
├── App.jsx       usmerjanje (React Router)
├── index.css     slogi in CSS spremenljivke
└── main.jsx
```

## Namestitev in zagon

Potrebuješ Node.js (različica 20 ali novejša).

```bash
git clone https://github.com/UPORABNIK/popotnik.git
cd popotnik
npm install
npm run dev
```

Aplikacija se odpre na naslovu http://localhost:5173.

Drugi ukazi:

```bash
npm run lint     # preverjanje kode
npm run build    # produkcijska različica v mapi dist
npm run preview  # ogled produkcijske različice
```

## Licence

Ilustracije in ikona so lastno delo. Aplikacija uporablja sistemske pisave.
