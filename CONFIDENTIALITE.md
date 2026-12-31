# Confidentialité — Viewer 3D

Dernière mise à jour : 31 décembre 2026.

Viewer 3D est une application locale. Elle ne crée aucun compte, n'affiche aucune publicité et ne contient aucun pistage.

## Vos fichiers

- Les modèles 3D que vous ouvrez (pièces, assemblages, archives, photos de croquis) sont lus et traités **sur votre appareil**. Ils ne sont envoyés à aucun serveur, ni à l'auteur, ni à un tiers.
- Les exports que vous générez (STL, OBJ, PLY, PNG, PDF de revue, JSON) sont écrits là où vous les enregistrez, et nulle part ailleurs.

## Connexions réseau

- Certaines bibliothèques de lecture CAO (noyau de maillage STEP/IGES, décompression) se chargent depuis un CDN public (jsDelivr) au premier usage des formats concernés. Cette requête ne contient **aucune donnée de vos fichiers** : elle télécharge du code, comme un navigateur charge une page.
- Si vous collez l'URL d'un modèle à charger, l'application télécharge ce modèle depuis l'adresse que vous avez fournie.
- Hors ces deux cas, l'application fonctionne sans connexion.

## Données personnelles

- Aucune donnée personnelle n'est collectée, stockée sur un serveur ou partagée.
- Les réglages de l'interface peuvent être conservés localement sur l'appareil (stockage du navigateur intégré) ; les effacer revient à effacer les données de l'application.

## Contact

Pour toute question : ouvrir une issue sur le dépôt GitHub du projet.
