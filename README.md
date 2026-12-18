# Portfolio — noah.fidio.fr

Site statique, sans build : HTML, CSS et JavaScript simples.

## Structure

| Fichier | Rôle |
| --- | --- |
| `index.html` | Coquille de la page, métadonnées, contenu de secours sans JavaScript |
| `assets/js/content.js` | Tout le contenu, en français et en anglais (`[fr, en]`) |
| `assets/js/app.js` | Parcours langue → choix → page, filtres, copie e-mail et téléphone |
| `assets/css/style.css` | Styles et animations au défilement |
| `assets/cv/` | CV en français et en anglais |
| `CNAME` | Domaine personnalisé pour GitHub Pages |

## Modifier le contenu

Tout le texte est dans `assets/js/content.js`. Chaque texte est une paire `['français', 'english']`.
Pour remplacer un CV, remplacer le PDF dans `assets/cv/` en gardant le même nom.

## Adresses

- `/` : choix de la langue
- `/?l=fr` : choix du parcours
- `/?l=fr&p=freelance` : page Freelance
- `/?l=en&p=jobs` : page Stage / emploi, en anglais

## Lancer en local

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Mettre en ligne sur noah.fidio.fr

### Option A : GitHub Pages

1. Pousser ce dossier dans un dépôt GitHub (par exemple `N0AH-sve/portfolio`).
2. Dans le dépôt : Settings › Pages › Source : branche `main`, dossier `/ (root)`.
3. Le fichier `CNAME` règle déjà le domaine `noah.fidio.fr`.
4. Chez le gestionnaire DNS de fidio.fr, ajouter :

   | Type | Nom | Valeur |
   | --- | --- | --- |
   | CNAME | `noah` | `n0ah-sve.github.io.` |

5. Une fois le DNS propagé, cocher « Enforce HTTPS » dans Settings › Pages.

### Option B : Vercel (là où est déjà fidio.fr)

1. Importer le dépôt dans Vercel, framework « Other », sans commande de build.
2. Settings › Domains : ajouter `noah.fidio.fr`.
3. Ajouter chez le gestionnaire DNS l'enregistrement CNAME `noah` que Vercel indique (en général `cname.vercel-dns.com.`).
