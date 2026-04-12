# ISS Localisation

Projet de localisation de la Station Spatiale Internationale (ISS) en Formation ENI Rennes 

## Aperçu

<img src="image/banner-screenshot-issLocalisation.png" alt="aperçu du site issSunrise" title="Hero Banner du site issSunrise" width="100%">

## A propos

Ce projet est à la base un TP réalisé dans le cadre de la formation "Développeur Web et Web Mobile" de l'<a href="https://www.eni-ecole.fr/campus/rennes/"  target="_blank" rel="noopener noreferrer">ENI de Rennes</a> qui a été complété et prolongé à des fins d'apprentissage.
🔗 <a href="https://mathildeguedon.github.io/IssSunrise/" target="_blank" rel="noopener noreferrer">Voir le site en ligne</a>

## Fonctionnalités

- 🔍 **Position ISS en temps réel** (API Open Notify) - actualisation 10s
- 🔆 **Détection automatique des levers et couchers de soleil** (API Sunrise Sunset) avec marqueurs
- 🌙 **Jour/Nuit réactif** avec fonds NASA (2 images dynamiques)
- 🗺️ **Trajectoire Leaflet** avec gestion de l'antiméridien (-180° à +180°)
- 📟 **Design responsive** : Expérience fluide quel que soit le support : mobile, tablette ou ordinateur.

## Technologies utilisées

- HTML 5, CSS 3
- JavaScript
- librairie Leaflet : https://leafletjs.com
- API : http://api.open-notify.org, https://api.sunrise-sunset.org
- Illustrations : téléchargées sur le site de la NASA et Freepik

![Static Badge](https://img.shields.io/badge/html%205-%23E34F26?style=plastic&logo=html5&logoColor=white)
![Static Badge](https://img.shields.io/badge/CSS%203-%23663399?style=plastic&logo=css&logoColor=white)
![Static Badge](https://img.shields.io/badge/JavaScript-%23F7DF1E?style=plastic&logo=javascript&logoColor=white)
![Static Badge](https://img.shields.io/badge/-Leaflet-%23199900?style=plastic&logo=leaflet&labelColor=%23199900)
![Static Badge](https://img.shields.io/badge/OpenStreetMap-%237EBC6F?style=plastic&logo=openstreetmap&logoColor=%23ffffff&color=%237EBC6F)
![Static Badge](https://img.shields.io/badge/Freepik-%231273EB?style=plastic&logo=freepik&logoColor=white)


## Objectifs pédagogiques

Ce projet m'a permis de :

- Faire des requêtes **API** 
- Mettre en place des **fonctions asynchrones** avec les mots-clés **async/await**
- Appréhender la **librairie Leaflet**
- Aborder la gestion de l'antiméridien (-180 à 180° de longitude)
- Gérer l'affichage d'une **carte**
- Convertir des dates en **timestamp**
- Concevoir une architecture **Responsive**
- Travailler l'**accessibilité** du site (icône des marqueurs)

## Captures d'écran

### Page principale
<img src="image/home-screenshot-issLocalisation.png" alt="page d'accueil du site issSunrise" title="page d'accueil" max-height="300">

### Visualisation de la trajectoire de l'ISS
<img src="image/map-screenshot-issLocalisation.png" alt="carte leaflet et OpenStreetMap" title="affichage de la trajectoire de l'ISS en temps réel" max-height="300">

### Accessibilité des marqueurs de la carte
<img src="image/screenshot-issLocalisation-legende-marqueur.png" alt="légende des marqueurs" title="légende au clic sur l'icône" max-height="300">

### Page 404
<img src="image/capture-ecran-page-404-astronaute-ISS.png" alt="page 404 avec lien vers l'accueil" title="page 404" max-height="300">

## Améliorations futures

- 🌍 vue 3d de la trajectoire de l'ISS
- 🚀 complétion de la carte avec ajout d'autres marqueurs
- 📍 prochain passage au-dessus d'un point de coordonnées

## Contact

Mathilde Guédon - mathilde2.guedon@hotmail.fr - 
<a href="https://www.linkedin.com/in/mathilde-guédon-a08a08369" target="_blank" rel="noopener noreferrer">LinkedIn</a>
