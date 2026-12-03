// Zero Fragile Selectors & Clean Code Policy (S11)
// Folosire: node scripts/check-hygiene.mjs [fișiere sau foldere...]
// Implicit verifică tests/, fără folderele cu greșeli intenționate.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const Q = `['"\`]`;
const REGULI = [
  { regex: new RegExp(`\\.locator\\(\\s*${Q}\\/\\/`), mesaj: 'XPath în locator' },
  { regex: /xpath=/, mesaj: 'XPath explicit' },
  { regex: /\bcss=/, mesaj: 'CSS explicit' },
  { regex: new RegExp(`\\.locator\\(\\s*${Q}[.#]`), mesaj: 'clasă sau ID CSS' },
  {
    regex: new RegExp(`\\.locator\\(\\s*${Q}(?:div|ul|li|span|button|input)\\b`),
    mesaj: 'tag HTML în locator',
  },
  { regex: /\.nth\(/, mesaj: 'index nth()' },
  { regex: /\bpage\.pause\s*\(|\.pause\s*\(\s*\)/, mesaj: 'pauză de debug' },
  { regex: /\bwaitForTimeout\s*\(/, mesaj: 'hard wait' },
  { regex: /\bforce\s*:\s*true\b/, mesaj: 'acțiune forțată' },
  {
    regex: new RegExp(`\\.goto\\(\\s*${Q}https?:\\/\\/`),
    mesaj: 'URL absolut în goto()',
  },
  { regex: /expect\(\s*await\b/, mesaj: 'asertare fără reîncercare' },
];
const IGNORATE_IMPLICIT = ['locator-lab', 'tema'];

const colecteaza = (cale, explicit) => {
  if (statSync(cale).isFile()) {
    return /\.(spec|test)\.ts$/.test(cale) || explicit ? [cale] : [];
  }
  return readdirSync(cale)
    .filter((nume) => explicit || !IGNORATE_IMPLICIT.includes(nume))
    .flatMap((nume) => colecteaza(join(cale, nume), false));
};

const argumente = process.argv.slice(2);
const fisiere = (argumente.length ? argumente : ['tests'])
  .flatMap((cale) => colecteaza(cale, argumente.length > 0));

let probleme = 0;
for (const fisier of fisiere) {
  readFileSync(fisier, 'utf8').split(/\r?\n/).forEach((linie, i) => {
    for (const { regex, mesaj } of REGULI) {
      if (regex.test(linie)) {
        probleme++;
        console.log(`❌ ${fisier}:${i + 1}  ${mesaj}  →  ${linie.trim()}`);
      }
    }
  });
}
console.log(probleme
  ? `\n${probleme} problemă(e) găsite.`
  : `✅ ${fisiere.length} fișiere verificate, nicio problemă.`);
process.exit(probleme ? 1 : 0);
