# EventHub — Mini-projet Angular 21

Application web qui permet de consulter les événements d'une association étudiante (ateliers, conférences, sport, rencontres), de les filtrer par catégorie, de voir leur détail et de gérer une liste de favoris. Les données sont définies dans le code TypeScript : aucune API ni base de données.

**Auteur :** Eya Ben Saber

## Versions utilisées

- Angular : ^21.2.0
- Node.js : 22 ou plus
- npm : 10 ou plus

## Installation et lancement

```bash
git clone URL_DU_DEPOT
cd eventhub-eya-bensaber
npm install
ng serve
```

Puis ouvrir http://localhost:4200

## Structure des composants

- **Header** : titre de l'application et menu de navigation.
- **EventList** : liste des événements, filtre par catégorie et favoris (signals).
- **EventCard** : carte d'un événement, signale au parent le clic sur « favori ».
- **EventDetails** : détail d'un événement choisi via l'URL `/events/:id`.
- **About** : page de présentation, chargée en lazy loading.
- **NotFound** : page affichée quand l'URL ne correspond à aucune route.

## Routes

| URL | Composant |
|---|---|
| `/` | redirection vers `/events` |
| `/events` | EventList |
| `/events/:id` | EventDetails |
| `/about` | About (lazy loading avec `loadComponent`) |
| `**` | NotFound |

## Fonctionnalités réalisées

- Liste avec `@for` (`track`) et message `@empty`
- Carte : `input()`, `output()`, pipes `date`, `currency`, `uppercase`
- Favoris avec `update()` et compteur `computed()`
- Filtre par catégorie avec un signal
- Routage : redirection, route paramétrée, `routerLink`, `routerLinkActive`, page 404
- Détail via `input()` et `withComponentInputBinding()`
- Lazy loading de la page About
- Interface responsive

## Captures d'écran

Liste des événements avec favoris :

![Liste des événements](captures/liste.png)

Filtre par catégorie (Sport) :

![Filtre par catégorie](captures/filtre.png)

Détail d'un événement :

![Détail d'un événement](captures/detail.png)

Version téléphone :

![Version téléphone](captures/mobile.png)
