# Barkeeper Card

A Home Assistant dashboard card for your home bar. Enter the bottles you own and it shows which cocktails you can mix right now, which ones are missing a single ingredient, and what to buy next.

> The interface and the recipes are in **German**.

![Barkeeper Card](docs/bar.jpg)

## Features

- 538 built-in drinks with photo, ingredients, measures and instructions, 47 of them without alcohol
- Tabs: *Kann ich mixen* (can mix), *Fehlt 1* (one ingredient missing), *Alle* (all), favorites
- Filter by spirit, search by name or ingredient, random pick
- *Was kaufen?* works out which purchases unlock the most new cocktails
- Missing ingredients go to your shopping list with one tap
- Garnish never blocks a cocktail
- Scale a recipe from 1 to 4 drinks
- Favorites and star ratings
- Add your own recipes from a JSON file

## Installation

### Home Assistant Marketplace (2026.11 or newer)

1. Go to **Settings > Marketplace** and add a custom repository:
   `https://github.com/caterashi/barkeeper-card`, type **Dashboard**.
2. Open **Barkeeper Card** and download it.
3. Reload the browser.

On older versions, do the same in HACS.

### Manual

Copy `dist/barkeeper-card.js` to `config/www/` and add `/local/barkeeper-card.js` as a dashboard resource of type *JavaScript module*.

## Setup

1. Create a to-do list for your bottles (sidebar **To-do lists > Create list**), for example `Bar`, which becomes `todo.bar`.
2. Add the card to a dashboard. It looks best in a view of type **Panel (single card)**.

```yaml
type: custom:barkeeper-card
bottles: todo.bar
shopping_list: todo.shopping_list
```

3. Tap **Meine Flaschen** and add what you have at home. Ice, water, sugar, salt and soda water always count as available.

## Options

| Option | Default | Description |
| --- | --- | --- |
| `bottles` | `todo.bar` | To-do list that holds your bottles |
| `shopping_list` | `todo.shopping_list` | List for missing ingredients |
| `favorites` | – | To-do list for favorites and ratings, shared by all devices. Without it they stay in the browser |
| `recipes` | – | URL of a JSON file with your own recipes, e.g. `/local/my-cocktails.json` |
| `builtin` | `true` | Show the built-in recipes |
| `photos` | `true` | Load photos from images.unsplash.com. With `false`, or offline, the card draws the glass itself |
| `title` | `Bar` | Heading |
| `transparent` | `false` | No background of its own, for dashboards with a dark wallpaper |
| `height` | full view | CSS height, e.g. `700px` |

## Your own recipes

The file is a list. Only `n` and `ing` are required. A recipe with the same name as a built-in one replaces it.

```json
[
  {
    "n": "Mein Spritz",
    "ing": [["Aperol", "6 cl"], ["Prosecco", "9 cl"], ["Orange", "1 Scheibe"]],
    "de": "Alles auf Eis in ein Weinglas geben.",
    "glas": "Wine glass",
    "alc": "Alcoholic",
    "img": "/local/my-spritz.jpg",
    "farbe": "#f2702a"
  }
]
```

`alc` is `Alcoholic` or `Non alcoholic`. Ingredient names can be German or English.

## Development

`node build.mjs` puts `src/recipes.json` and the version from `package.json` into `dist/barkeeper-card.js`. There are no dependencies.

## Credits

- Photos: [Unsplash](https://unsplash.com), loaded directly from there under the [Unsplash License](https://unsplash.com/license). They were matched by drink, glass and color and do not always show the exact drink.
- Drink names and ingredient lists of 441 drinks come from [TheCocktailDB](https://www.thecocktaildb.com). The German instructions were written for this card. The other 97 recipes were written for this card as well.

The code is under the [MIT License](LICENSE). Please drink responsibly.
