# Stylsofresh - Clone de Leadsofresh

## Structure du projet

```
stylsofresh/
├── config.json           # Configuration (couleurs, fonts, branding)
├── data/
│   ├── content.json      # Tous les textes (headings, paragraphs, buttons)
│   ├── images.json       # URLs de toutes les images
│   └── structure.json    # Structure des pages et sections
├── assets/
│   ├── images/           # Images téléchargées
│   └── css/              # Fichiers CSS
└── docs/
    └── (documentation)
```

## Couleurs originales

| Couleur | Hex | Usage |
|---------|-----|-------|
| Violet principal | `#6a35ff` | Boutons, accents |
| Violet secondaire | `#7859d1` | Dégradés |
| Bleu foncé | `#2d3958` | Texte principal |
| Rose accent | `#f14a59` | Highlights |
| Cyan | `#4ddffd` | Highlights |
| Fond clair | `#f8faff` | Background |
| Gris | `#7b88a8` | Texte secondaire |

## Typographie

- **Font**: DM Sans (Google Fonts)
- **Weights**: 400, 500, 700

## Prochaines étapes

1. [ ] Définir les nouvelles couleurs dans `config.json`
2. [ ] Télécharger les images dans `assets/images/`
3. [ ] Créer le nouveau logo "Stylsofresh"
4. [ ] Recréer le site (Next.js / Webflow)
5. [ ] Remplacer les textes avec ceux de `data/content.json`

## Scraping effectué avec

- **Actor**: `apify/web-scraper` (98.8% success rate)
- **Date**: 2025-12-31
