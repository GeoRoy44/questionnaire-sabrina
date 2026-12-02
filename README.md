# Questionnaire · Fiche auteur Sabrina Dos Santos

Version web du questionnaire papier. Dix exemples de textes à noter de 1 à 5, six critères par texte, un verdict, deux zones de commentaire, puis une synthèse automatique.

## Contenu

- `index.html` : structure et contenu statique de la page.
- `style.css` : mise en page, responsive et feuille d'impression.
- `app.js` : données des dix textes, état des réponses, récapitulatif.

## Fonctionnement

Aucun serveur, aucune dépendance, aucun appel réseau en dehors des polices. Les réponses sont stockées dans le navigateur (`localStorage`) et ne quittent pas l'appareil. Trois sorties sont proposées : copie du récapitulatif, fichier texte, sauvegarde JSON. L'impression produit six pages A4, deux fiches par page.

## Mise en ligne

Le site est statique : il suffit de servir le dossier. Sur GitHub, activer Pages sur la branche principale, dossier racine.

## Charte

Fond `#F1F3F3`, encre `#1E2424`, vert `#0C4023`, rouge `#EB5E55`, filets `#D5DADA`. Titres Archivo, texte Public Sans.
