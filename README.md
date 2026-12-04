# atelier-ui

- [Hub Decode Pro](https://app.notion.com/p/42c581b52a25810886b9c21d85f5671d)
- [Catalogue](https://faustine-gl.github.io/atelier-ui/)
- [Reprise](DECODE_PRO.md)
- [Statut](STATUS.md)

Bibliothèque de composants partagée. Les projets l'installent avec le registre shadcn. L'identité visuelle vient du thème du projet, pas de cette bibliothèque.

Le dépôt est public : [faustine-gl/atelier-ui](https://github.com/faustine-gl/atelier-ui). L'inventaire est dans [INVENTAIRE.md](INVENTAIRE.md).

## Les 17 pièces essentielles

```bash
npx shadcn@latest add faustine-gl/atelier-ui/site-header
npx shadcn@latest add faustine-gl/atelier-ui/link-footer
npx shadcn@latest add faustine-gl/atelier-ui/contact-form
npx shadcn@latest add faustine-gl/atelier-ui/cookie-consent
npx shadcn@latest add faustine-gl/atelier-ui/not-found
npx shadcn@latest add faustine-gl/atelier-ui/faq-list
npx shadcn@latest add faustine-gl/atelier-ui/testimonials
npx shadcn@latest add faustine-gl/atelier-ui/newsletter
npx shadcn@latest add faustine-gl/atelier-ui/team-grid
npx shadcn@latest add faustine-gl/atelier-ui/index-list
npx shadcn@latest add faustine-gl/atelier-ui/artwork-grid
npx shadcn@latest add faustine-gl/atelier-ui/artwork-viewer
npx shadcn@latest add faustine-gl/atelier-ui/exhibition-list
npx shadcn@latest add faustine-gl/atelier-ui/cart-summary
npx shadcn@latest add faustine-gl/atelier-ui/stats-band
npx shadcn@latest add faustine-gl/atelier-ui/session-calendar
npx shadcn@latest add faustine-gl/atelier-ui/session-chart
```

Les jetons viennent avec ces pièces. Les autres pièces intégrées sont dans [INVENTAIRE.md](INVENTAIRE.md). `button` est un exemple de pipeline, pas un composant de projet.

Pour figer une révision :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/<item>#<ref>
```

Aucun tag n'est posé. Sans `#ref`, le CLI lit la branche par défaut.

## Thèmes

Le défaut est **neutre** (blanc et gris). Sport a le cobalt et le citron. Decode et Loyal-e sont vides. Artistes a un essai papier et rouge, pas une marque de site validée. Voir [docs/themes.md](docs/themes.md).

## Catalogue

La première page est « Le stock » : [https://faustine-gl.github.io/atelier-ui/](https://faustine-gl.github.io/atelier-ui/).

```bash
npm run storybook
npm run check
```

## Licence

MIT. Voir [LICENSE](LICENSE).
