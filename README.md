<p align="center">
  <img src="docs/images/banniere.png" alt="Viewer 3D — vos modèles 3D, partout" width="100%">
</p>

<p align="center">
  <b>Ouvrez la pièce. Mesurez-la. Comparez-la à sa version précédente.</b><br>
  Un viewer 3D local pour Windows et Android, en français, sans compte et sans envoyer vos fichiers sur un serveur.
</p>

<p align="center">
  <a href="https://github.com/Jonathanmx5/viewer-3d/releases/latest"><img alt="Dernière version" src="https://img.shields.io/badge/version-1.0.1-ff7a1a?style=for-the-badge&labelColor=141920"></a>
  <img alt="Windows et Android" src="https://img.shields.io/badge/Windows%20%2B%20Android-141920?style=for-the-badge&labelColor=141920&color=38c6d9">
  <img alt="100 % local" src="https://img.shields.io/badge/100%20%25-local-141920?style=for-the-badge&labelColor=141920&color=3ecf8e">
</p>

<p align="center">
  <a href="https://github.com/Jonathanmx5/viewer-3d/releases/latest"><b>⬇&nbsp;&nbsp;Télécharger Viewer 3D (.exe Windows / .apk Android)</b></a>
</p>

<br>

<p align="center">
  <img src="docs/images/ecrans.png" alt="La pièce de démonstration, la comparaison V1/V2 et l'atelier Esquisse" width="100%">
</p>

<br>

## Pourquoi Viewer 3D

|  |  |
|---|---|
| 🧩 **Vous ouvrez tout, ou presque** | SolidWorks, CATIA, STEP, IGES, STL, GLB, OBJ… et les formats Hexagon (Esprit, WORKNC, VISI, Radan) en prise en charge partielle. Pas besoin du logiciel CAO d'origine ni d'une licence pour montrer une pièce chez un client. |
| 📐 **Vous mesurez pour de vrai** | Distance avec écarts X/Y/Z, angle, rayon, longueur d'arête, coordonnées, accrochage aux sommets. Annotations numérotées et PDF de revue annotée à envoyer dans la foulée. |
| 🔀 **Vous voyez ce qui a changé** | Comparez V1 et V2 en superposition, côte à côte ou en écart colorié, avec le tableau chiffré des deltas : dimensions, volume, masse, centre de gravité. |
| 🔒 **Vos fichiers restent chez vous** | Tout est lu localement, sur l'appareil. Aucun compte, aucune publicité, aucun pistage. Le fichier client ne transite par aucun serveur. |

<br>

## Ce qu'il y a dedans

### 🧩 Ouvrir et montrer

- **Formats courants** — GLB/GLTF (avec animations), OBJ+MTL (avec textures), STL, PLY, FBX, DAE, 3DS, 3MF, AMF, OFF, WRL/VRML, X3D, USDZ/USDA, DXF, G-code, nuages de points (XYZ/PTS/PCD/LAS), JSON three.js, ZIP.
- **CAO** — natifs **SolidWorks** (.SLDPRT/.SLDASM) et **CATIA** (.CATPart/.CATShape/.CGR) en vraie 3D via la tessellation d'affichage du fichier, **STEP/IGES/BREP** maillés localement, **3DXML** avec assemblage.
- **Hexagon** — Esprit / Esprit Edge, WORKNC, VISI et Radan reconnus : géométrie ou aperçu extraits quand le fichier en contient, sinon la marche d'export exacte du logiciel est affichée.
- **Présentation** — vues prédéfinies et orthographique, matériau / fil de fer / rayons X, plan de coupe, vue éclatée, arbre des objets.

### 📐 Mesurer, annoter, analyser

- **Mesures** — distance ΔX/ΔY/ΔZ, angle, rayon/diamètre, longueur d'arête, coordonnées, accrochage aux sommets et milieux d'arête.
- **Annotations** — numérotées, exportables en PDF de revue annotée (4 vues + tableau des mesures, modèle joint).
- **Analyse** — étanchéité du maillage, volume, surface, masse estimée selon le matériau, centre de gravité, nombre de coques, triangles dégénérés.

### 🔀 Comparer et modifier

- **V1 / V2** — superposition (V1 orange, V2 cyan translucide), côte à côte, clignotement, écart colorié par distance avec tolérance, alignements et tableau des deltas.
- **Édition sur maillage** — déplacer une surface, créer ou enlever un chanfrein, ajouter un congé, annuler/refaire, export STL/OBJ/PLY.
- **Atelier Esquisse** — dessin 2D coté ou photo de croquis calibrée en fond, extrusion ou révolution, solide mesurable, analysable et exportable.

### ⚠️ Limites assumées

Écrites dans l'interface, sans détour : un natif enregistré sans tessellation retombe sur son aperçu, les positions d'assemblage .CATProduct ne sont pas lues, l'édition se fait sur le maillage et non sur la CAO paramétrique d'origine, et le PDF exporté est un PDF de revue annotée, pas un PDF 3D interactif.

<br>

## Captures d'écran

![Viewer 3D : pièce de démonstration, mesures et annotations](docs/capture-accueil.png)

*La pièce s'affiche en vraie 3D, avec ses dimensions, son volume et son centre de gravité ; mesures et annotations sont à portée de clic.*

![Comparaison V1 / V2 en superposition](docs/capture-comparaison.png)

*Comparaison de deux versions : V1 en orange, V2 en cyan translucide, écarts chiffrés à droite.*

![Atelier Esquisse : modéliser depuis un dessin 2D](docs/capture-esquisse.png)

*L'atelier Esquisse : profil 2D coté, photo de croquis en fond calibrée, puis extrusion ou révolution.*

<p align="center"><img src="docs/capture-mobile.png" alt="Viewer 3D sur Android" width="320"></p>

*La même application sur Android, au doigt.*

<br>

## Vos fichiers vous appartiennent

- **Aucun fichier n'est envoyé sur un serveur** : la lecture, le maillage et les mesures se font sur l'appareil.
- **Aucun compte, aucune publicité, aucun pistage.**
- Seule exception : certaines bibliothèques de lecture CAO (STEP/IGES) se chargent depuis un CDN au premier usage ; une connexion internet peut donc être nécessaire pour ces formats, mais vos fichiers, eux, ne partent nulle part.
- La politique complète est dans [CONFIDENTIALITE.md](CONFIDENTIALITE.md).

<br>

## Version web

Sans rien installer : **[jonathanmx5.github.io/viewer-3d](https://jonathanmx5.github.io/viewer-3d/)** — la même application, dans le navigateur, toujours 100 % locale pour vos fichiers. Elle s'installe aussi comme application web (PWA) et fonctionne hors ligne après la première visite.

## Installation

1. Ouvrez la [dernière version](https://github.com/Jonathanmx5/viewer-3d/releases/latest).
2. **Windows** : téléchargez `Viewer3D-Windows.exe` et lancez-le (version portable, aucune installation). L'exécutable n'étant pas signé, SmartScreen peut afficher un avertissement : « Informations complémentaires » puis « Exécuter quand même ».
3. **Android** : téléchargez `Viewer3D-Android.apk` et ouvrez-le sur votre téléphone. Android demandera d'autoriser l'installation depuis cette source : c'est normal hors Play Store.
4. Vérifiez l'empreinte SHA-256 indiquée dans les notes de version si vous voulez être sûr des fichiers.

<br>

---

<br>

## Pour les développeurs

### Organisation

| Dossier | Contenu |
|---|---|
| `www/` | L'application Viewer 3D (fichier unique `index.html`, partagé par Windows et Android). |
| `electron/` | La coquille desktop Electron (Windows). |
| `capacitor.config.json` | La coquille Android Capacitor (le projet Android est généré en CI). |
| `docs/` | Captures d'écran et visuels de cette page (`docs/images/`). |
| `test/` | Vérifications automatiques du projet (`npm test`). |
| `.github/workflows/` | `controle.yml` (vérifications à chaque push) et `build.yml` (construction .exe + .apk + Release). |

### Lancer le projet

```bash
npm install
npm test             # vérifications du projet
npm start            # lancer la version Electron (desktop)
npm run build:win    # produire dist/Viewer3D-Windows.exe (sous Windows)
npx cap add android  # générer le projet Android (une fois)
npx cap sync android
cd android && ./gradlew assembleDebug   # produire l'APK
```

La construction automatique et la publication sont décrites dans [PUBLICATION.md](PUBLICATION.md). L'historique des versions est dans [CHANGELOG.md](CHANGELOG.md).

<br>

## Licence

Aucune licence : le code est visible, mais tous droits sont réservés. Pour le réutiliser, demander l'accord de l'auteur.
