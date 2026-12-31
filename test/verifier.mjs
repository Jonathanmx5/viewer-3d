// Vérifications du projet Viewer 3D : structure, fichiers de configuration
// valides, application présente et complète. Lancé par `npm test` et par le
// workflow de contrôle à chaque push.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { execSync } from 'node:child_process';

let echecs = 0;
const verifier = (nom, condition) => {
  console.log(`${condition ? 'OK  ' : 'ÉCHEC'} ${nom}`);
  if (!condition) echecs++;
};

// Fichiers attendus
for (const f of ['www/index.html', 'electron/main.js', 'capacitor.config.json',
                 'package.json', 'README.md', 'CONFIDENTIALITE.md',
                 'PUBLICATION.md', 'CHANGELOG.md',
                 '.github/workflows/build.yml', '.github/workflows/controle.yml',
                 'docs/images/banniere.png', 'docs/images/ecrans.png',
                 'docs/capture-accueil.png', 'docs/capture-comparaison.png',
                 'docs/capture-esquisse.png', 'docs/capture-mobile.png', 'www/manifest.webmanifest',
                 'www/sw.js', 'www/icone-192.png', 'www/icone-512.png',
                 '.github/workflows/pages.yml']) {
  verifier(`présent : ${f}`, existsSync(f));
}

// Configurations JSON valides et cohérentes
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const cap = JSON.parse(readFileSync('capacitor.config.json', 'utf8'));
verifier('package.json : nom viewer-3d', pkg.name === 'viewer-3d');
verifier('package.json : version sémantique', /^\d+\.\d+\.\d+$/.test(pkg.version));
verifier('capacitor : webDir = www', cap.webDir === 'www');
verifier('capacitor : appId cohérent avec Electron', cap.appId === pkg.build.appId);

// Syntaxe JavaScript de la coquille Electron
try { execSync('node --check electron/main.js'); verifier('electron/main.js : syntaxe', true); }
catch { verifier('electron/main.js : syntaxe', false); }

// Application : taille plausible et fonctions clés présentes
const html = readFileSync('www/index.html', 'utf8');
verifier('www/index.html : taille > 500 Ko', statSync('www/index.html').size > 500_000);
for (const mot of ['Viewer 3D', 'SolidWorks', 'CATIA', 'Comparer', 'Esquisse']) {
  verifier(`www/index.html : contient « ${mot} »`, html.includes(mot));
}

// README : captures référencées présentes sur le disque
const readme = readFileSync('README.md', 'utf8');
for (const m of readme.matchAll(/\((docs\/[^)]+\.png)\)/g)) {
  verifier(`README : image ${m[1]}`, existsSync(m[1]));
}

console.log(echecs === 0 ? '\nTout est en ordre.' : `\n${echecs} vérification(s) en échec.`);
process.exit(echecs === 0 ? 0 : 1);
