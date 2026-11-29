# QualiAdept QA Automation Bootcamp – Sesiunea 11: Filosofia Localizatorilor

Repository-ul Sesiunii 11 (Modulul 5 – Strategii de Localizare și Asertări): locatori orientați spre
utilizator (`getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, `getByTestId`), modul strict,
chaining și `filter()`, refactorizarea suitei din S10 și **Zero Fragile Selectors & Clean Code Policy**.

Aplicația testată: **Task Tracker v1.1**, publicată la <https://tasktracker.qualiadept.eu>.
Copia locală identică este în `task-tracker/` (`BASE_URL=http://localhost:3000`).

## Pornire rapidă

```bash
git clone https://github.com/gdatcu/qualiadept-s11-locatori.git
cd qualiadept-s11-locatori
npm install
npx playwright install
npm test
```

Cerințe: Node.js 22, 24 sau 26 și `@playwright/test` 1.65 (din `package.json`).

## Ce conține

| Folder / fișier | Conținut |
|---|---|
| `tests/s11/` | Exemplele și rezolvările din capitolele 1–7 ale materialului |
| `tests/task-tracker/` | Suita A – Task Tracker v1.1, pe Chromium, Firefox și WebKit |
| `tests/todomvc/` | Suita B – TodoMVC (aplicație publică de antrenament) |
| `tests/saucedemo/` | Suita C – SauceDemo (aplicație publică de antrenament) |
| `tests/locator-lab/` | Tipare interzise și un test care pică intenționat (rulează doar la cerere) |
| `tests/tema/` | Starter-ul temei (Modulul 11 pe certify.qualiadept.eu) – **fără soluție** |
| `scripts/check-hygiene.mjs` | Zero Fragile Selectors & Clean Code Policy |
| `task-tracker/` | Copia locală a aplicației v1.1 |

## Scripturi

| Comandă | Ce face |
|---|---|
| `npm test` | Proiectele implicite (Suita A × 3 browsere, exemplele, TodoMVC, SauceDemo) |
| `npm run test:tracker` | Doar Suita A |
| `npm run test:exemple` | Exemplele din material |
| `npm run test:lab` | `locator-lab` (pică intenționat) |
| `npm run test:tema` | Starter-ul temei |
| `npm run check:hygiene` | Verificarea politicii pe `tests/` (fără `locator-lab` și `tema`) |
| `npm run report` | Raportul HTML |

## Tema M11

Starter-ul este în `tests/tema/task-tracker-locators.spec.ts`. Platforma evaluează tema în două etape:
Stage 1 (reguli statice, inclusiv pe comentarii) și Stage 2 (execuție reală în Chromium, cu Playwright 1.52,
fără retries). Nu folosi în temă `locator.visible()`, `locator.within()` sau opțiunea `description`.

Site-urile publice (TodoMVC, SauceDemo) se pot schimba fără anunț; testele pe ele nu intră în CI-ul echipei.
