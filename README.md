# Barkeeper Card

A Home Assistant dashboard card for your home bar. Enter the bottles you own and it shows which cocktails you can mix right now, which ones are missing a single ingredient, and what to buy next.

> Interface and recipes in **English** and **German**. The card follows the language of Home Assistant, or you pick one in its settings.

![Barkeeper Card](docs/bar.jpg)

## Features

- 670 built-in drinks with photo, ingredients, measures and instructions, 59 of them without alcohol
- Tabs: *Can mix*, *1 missing*, *All*, favorites
- Filter by taste: sour, sweet, bitter, creamy, fruity, sparkling, hot, light, strong
- Shows roughly how strong each drink is, estimated from the measures
- Suggests substitutes from the bottles you own, for example triple sec for Cointreau or cachaça for white rum
- Bottle empty? One tap takes it out of the bar and puts it on the shopping list
- Filter by spirit, search by name or ingredient, random pick
- *What to buy?* works out which purchases unlock the most new cocktails
- Missing ingredients go to your shopping list with one tap
- English and German, switchable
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

3. Tap **My bottles** and add what you have at home. Ice, water, sugar, salt and soda water always count as available.

## Options

| Option | Default | Description |
| --- | --- | --- |
| `bottles` | `todo.bar` | To-do list that holds your bottles |
| `shopping_list` | `todo.shopping_list` | List for missing ingredients |
| `language` | `auto` | `auto`, `en` or `de`. `auto` follows Home Assistant: German for German, English for everything else |
| `favorites` | – | To-do list for favorites and ratings, shared by all devices. Without it they stay in the browser |
| `recipes` | – | URL of a JSON file with your own recipes, e.g. `/local/my-cocktails.json` |
| `builtin` | `true` | Show the built-in recipes |
| `photos` | `true` | Load photos from images.unsplash.com. With `false`, or offline, the card draws the glass itself |
| `title` | `Bar` | Heading |
| `transparent` | `false` | No background of its own, for dashboards with a dark wallpaper |
| `height` | full view | CSS height, e.g. `700px` |

## For other cards and scripts

The card fires a `barkeeper-card` event on `window` with `detail.card` and `detail.action` (`ready`, `open`, `close`, `cart`). Call `preventDefault()` on `cart` to open your own shopping list view. `window.barkeeperCard` offers `kanon(name)` to recognise an ingredient and `gekauft(hass, name, list)` to add something you bought to the bottles.

## Your own recipes

The file is a list. Only `n` and `ing` are required. A recipe with the same name as a built-in one replaces it.

```json
[
  {
    "n": "My Spritz",
    "ing": [["Aperol", "6 cl"], ["Prosecco", "9 cl"], ["Orange", "1 slice"]],
    "en": "Pour everything over ice in a wine glass.",
    "de": "Alles auf Eis in ein Weinglas geben.",
    "glas": "Wine glass",
    "alc": "Alcoholic",
    "img": "/local/my-spritz.jpg",
    "farbe": "#f2702a"
  }
]
```

`alc` is `Alcoholic` or `Non alcoholic`. Ingredient names can be German or English. If only one of `en` and `de` is given, both languages show it.

## Development

`node build.mjs` puts `src/recipes.json`, the English texts from `src/en.json` and the version from `package.json` into `dist/barkeeper-card.js`. There are no dependencies.

## Credits

- Photos: [Unsplash](https://unsplash.com), loaded directly from there under the [Unsplash License](https://unsplash.com/license). They were matched by drink, glass and color and do not always show the exact drink.
- Drink names and ingredient lists of 441 drinks come from [TheCocktailDB](https://www.thecocktaildb.com). The instructions were written for this card. The other 229 recipes were written for this card as well.

The code is under the [MIT License](LICENSE). Please drink responsibly.
