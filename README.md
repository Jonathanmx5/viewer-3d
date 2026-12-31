# Viewer 3D — vos modèles 3D, partout, sans rien envoyer sur un serveur

**Le problème.** Ouvrir une pièce SolidWorks, CATIA ou STEP chez un client, sur le terrain ou en déplacement, suppose d'habitude le logiciel CAO d'origine, une licence, ou l'envoi du fichier sur un service en ligne. Pour un commercial ou un technicien qui veut juste montrer, mesurer et discuter une pièce, c'est disproportionné.

**La solution.** Viewer 3D est une application locale, Windows (.exe portable) et Android (.apk), qui ouvre un maximum de formats 3D directement sur l'appareil : glissez le fichier, la pièce s'affiche en vraie 3D, vous la tournez, la mesurez, l'annotez et la comparez à sa version précédente. Aucun compte, aucune installation côté Windows, et vos fichiers clients ne quittent jamais la machine.

## Captures d'écran

![Viewer 3D : pièce de démonstration, mesures et annotations](docs/capture-accueil.png)

*La pièce s'affiche en vraie 3D, avec ses dimensions, son volume et son centre de gravité ; mesures et annotations sont à portée de clic.*

![Comparaison V1 / V2 en superposition](docs/capture-comparaison.png)

*Comparaison de deux versions : V1 en orange, V2 en cyan translucide, écarts chiffrés à droite.*

![Atelier Esquisse : modéliser depuis un dessin 2D](docs/capture-esquisse.png)

*L'atelier Esquisse : profil 2D coté, photo de croquis en fond calibrée, puis extrusion ou révolution.*

<p align="center"><img src="docs/capture-mobile.png" alt="Viewer 3D sur Android" width="320"></p>

*La même application sur Android, au doigt.*

## Ce que vous pouvez faire

| Besoin | Dans Viewer 3D |
|---|---|
| Montrer une pièce | Vues prédéfinies, orthographique, matériau / fil de fer, plan de coupe, vue éclatée, arbre des objets |
| Mesurer | Distance avec écarts X/Y/Z, angle, rayon/diamètre, longueur d'arête, coordonnées, accrochage aux sommets |
| Annoter | Annotations numérotées, export PDF de revue annotée (4 vues + tableau des mesures) |
| Analyser | Étanchéité du maillage, volume, surface, masse estimée selon le matériau, centre de gravité, nombre de coques |
| Comparer V1 / V2 | Superposition, côte à côte, clignotement, écart colorié par distance avec tolérance, tableau des deltas |
| Modifier légèrement | Sur le maillage : déplacer une surface, chanfrein, congé, annuler/refaire, export STL/OBJ/PLY |
| Modéliser vite | Atelier « Esquisse » : dessin 2D ou photo de croquis calibrée, extrusion ou révolution, solide mesurable et exportable |

## Formats ouverts

GLB/GLTF (avec animations), OBJ+MTL (avec textures), STL, PLY, FBX, DAE, 3DS, 3MF, AMF, OFF, WRL/VRML, X3D, USDZ/USDA, DXF, G-code, nuages de points (XYZ/PTS/PCD/LAS), JSON three.js, ZIP.

CAO : natifs **SolidWorks** (.SLDPRT/.SLDASM) et **CATIA** (.CATPart/.CATShape/.CGR) en vraie 3D via la tessellation d'affichage enregistrée dans le fichier, **STEP/IGES/BREP** maillés localement, **3DXML** avec assemblage. Formats **Hexagon** (Esprit / Esprit Edge, WORKNC, VISI, Radan) reconnus en prise en charge partielle : géométrie ou aperçu extraits quand le fichier en contient, sinon la marche d'export exacte du logiciel est affichée.

Limites assumées, écrites dans l'interface : un natif enregistré sans tessellation retombe sur son aperçu, les positions d'assemblage .CATProduct ne sont pas lues, l'édition se fait sur le maillage et non sur la CAO paramétrique d'origine, et le PDF exporté est un PDF de revue annotée, pas un PDF 3D interactif.

## Confidentialité

Vos fichiers sont lus localement, sans envoi sur un serveur. Seule exception : certaines bibliothèques de lecture CAO (STEP/IGES) se chargent depuis un CDN au premier usage, une connexion internet peut donc être nécessaire pour ces formats.

## Télécharger

Allez dans l'onglet **Releases** de ce dépôt :

- **Windows** : `Viewer3D-Windows.exe` — version portable, aucune installation. L'exécutable n'étant pas signé, Windows SmartScreen peut afficher un avertissement : « Informations complémentaires » puis « Exécuter quand même ».
- **Android** : `Viewer3D-Android.apk` — installez-le en autorisant, si Android le demande, l'installation depuis votre navigateur.

## Construire soi-même

Prérequis : Node.js 22+.

```bash
npm install
npm start            # lancer la version Electron (desktop)
npm run build:win    # produire dist/Viewer3D-Windows.exe (sous Windows)
npx cap add android  # générer le projet Android (une fois)
npx cap sync android
cd android && ./gradlew assembleDebug   # produire l'APK
```

La construction automatique (.exe + .apk + Release) est dans `.github/workflows/build.yml` : onglet **Actions** → « Build Viewer 3D (.exe + .apk) » → « Run workflow », ou poussez un tag `v*`.

## Structure

- `www/index.html` — l'application Viewer 3D (fichier unique, partagé par Windows et Android)
- `electron/main.js` — coquille desktop Electron
- `capacitor.config.json` — coquille Android Capacitor
