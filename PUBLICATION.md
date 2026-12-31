# Publier Viewer 3D

## Principe

La publication est automatique : le workflow `.github/workflows/build.yml` construit le `.exe` Windows (Electron, portable) et l'`.apk` Android (Capacitor, debug signé) sur les runners GitHub, puis publie une Release avec les deux fichiers et leurs empreintes SHA-256 dans les notes.

Le workflow `.github/workflows/controle.yml` vérifie le projet à chaque push sur `main` et à chaque demande de fusion. Rien n'est publié par ce workflow : il ne fait que vérifier.

## Publier une version

1. Mettre à jour le numéro de version dans `package.json` et l'entrée correspondante dans `CHANGELOG.md`.
2. Pousser sur `main` (le contrôle doit passer).
3. Onglet **Actions** → « Build Viewer 3D (.exe + .apk) » → **Run workflow** sur `main` — ou pousser un tag `v*`.
4. La Release `v<version>` est créée avec `Viewer3D-Windows.exe`, `Viewer3D-Android.apk` et leurs SHA-256.
5. Vérifier sur un vrai téléphone Android et un vrai PC Windows avant d'annoncer la version : ouverture d'un fichier, mesure, comparaison.

## Signature

- **Windows** : l'exécutable n'est pas signé. SmartScreen affiche un avertissement au premier lancement (« Informations complémentaires » → « Exécuter quand même »). Signer demanderait un certificat de signature de code (payant, renouvelable) ; à décider si l'application est distribuée largement.
- **Android** : l'APK est signé avec la clé de débogage générée en CI. Il s'installe directement, mais chaque construction peut produire une signature différente : une mise à jour peut donc exiger de désinstaller l'ancienne version. Pour des mises à jour propres (et a fortiori le Play Store), créer une clé de publication dédiée, la sauvegarder hors de l'ordinateur, et la fournir à la CI via les secrets GitHub — jamais dans le dépôt.

## Avant de rendre le dépôt public

- Relire `README.md` et `CONFIDENTIALITE.md`.
- Vérifier qu'aucun fichier client, aucune capture contenant des données sensibles et aucun secret ne figurent dans l'historique.
- Décider de la licence (actuellement : tous droits réservés).
