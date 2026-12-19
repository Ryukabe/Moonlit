# Moonlit

A calm, night-only dark theme for Obsidian, and a portable colour system to go with it.

![Moonlit](assets/moonlit-banner.png)

![Moonlit palette](assets/moonlit-palette.png)

Moonlit is built around one image: a luminous full moon (`#E0DDD8`) against a moonless night sky (`#0A0A0A`). Everything else in the palette exists to support that contrast: cool, near-black slates for surfaces, a warm silver-ivory for the single accent, and muted semantic colours that never shout over the text.

> `v1.0.0` is dark-only. A light variant is planned for a future release.

## Why I built it

I spend a lot of time reading and writing in Obsidian, usually late. Most dark themes I tried were either too high-contrast and tiring, or too colourful and distracting. I wanted an interface that gets out of the way: quiet surfaces, one soft accent, and colour used only when it carries meaning (errors, warnings, success).

## The idea

The palette is a moonlit scene. The background is the sky with the moon removed, so it stays as close to black as possible. The accent is the moon itself, warm rather than cold white, which is why it feels calmer than the silver-blue and frost-blue accents I tested and rejected during development. Between them sits a cool slate scale that gives depth without introducing a competing hue.

## Design philosophy

- **Calm over contrast.** Text is `#F4F6F9`, not pure white; surfaces step up gently from `#0A0A0A`.
- **One accent.** The moon colour is the only highlight. Hover, focus, selection, and links are all tints of it.
- **Colour means something.** Red, orange, yellow, green, and cyan map to error, warning, caution, success, and info, and are desaturated so they read as signals, not decoration.
- **Standard names in code.** Tokens use `background`, `foreground`, `border`, `accent`, `error`, and so on, so the system ports easily to other tools.

## Palette

### Core tokens

| Token | Hex | Role |
|---|---|---|
| `background` | `#0A0A0A` | App background |
| `background-secondary` | `#131417` | Sidebars, panels |
| `background-elevated` | `#1B1D22` | Cards, hover surfaces |
| `border` | `#272A30` | Dividers |
| `border-strong` | `#3B4049` | Emphasised borders |
| `foreground` | `#F4F6F9` | Primary text |
| `foreground-secondary` | `#C4C9D2` | Secondary text |
| `foreground-muted` | `#8A909C` | Muted text, placeholders |

### Moon accent

| Token | Hex | Role |
|---|---|---|
| `accent` | `#E0DDD8` | Primary accent |
| `accent-hover` | `#EFECE6` | Hover |
| `accent-secondary` | `#D4D0C8` | External links, secondary |
| `accent-muted` | `#C8C4BC` | Tags |

### Semantic colours

Each hue has four stops (`300`, `400`, `500`, `700`). The `400` stop is the default.

| Hue | Role | 300 | 400 | 500 | 700 |
|---|---|---|---|---|---|
| Red | `error` | `#DC9A9E` | `#C97A7E` | `#A35A5E` | `#4A2729` |
| Orange | `warning` | `#DEB18E` | `#CC966E` | `#A6744F` | `#4C3321` |
| Yellow | `caution` | `#DBC89B` | `#C9B27C` | `#A38D5B` | `#4A3F26` |
| Green | `success` | `#A4C1A6` | `#86A888` | `#658667` | `#2B3C2C` |
| Cyan | `info` | `#95BDC6` | `#74A3AD` | `#55818A` | `#243A3F` |
| Blue | `blue` | `#A2B9CE` | `#829EB8` | `#617D96` | `#293744` |
| Purple | `purple` | `#B8A4CB` | `#9E86B5` | `#7D6793` | `#362C40` |
| Pink | `pink` | `#D2A6B9` | `#BD879E` | `#9A677D` | `#442C37` |

### Functional states

| Token | Value |
|---|---|
| `hover` | `#1B1D22` |
| `active` | `rgba(224, 221, 216, 0.12)` |
| `focus` | `rgba(224, 221, 216, 0.55)` |
| `selection` | `rgba(224, 221, 216, 0.18)` |
| `highlight` | `rgba(201, 178, 124, 0.22)` |

## Repository layout

```
moonlit/
├── assets/
│   ├── moonlit-banner.png
│   └── moonlit-palette.png
├── palette/
│   ├── moonlit.json              # Machine-readable token spec
│   ├── moonlit-base-48.css       # Raw 48-swatch scale
│   └── moonlit.css               # Semantic tokens (standalone)
├── ports/
│   ├── scss/                     # SCSS variables
│   ├── tailwind/                 # Tailwind preset
│   ├── shell/                    # OSC terminal script (moonlit-dark.sh)
│   ├── kitty/                    # kitty terminal theme
│   └── alacritty/                # Alacritty terminal theme
├── CHANGELOG.md
└── LICENSE
```

The raw scale and the semantic mapping are kept in separate files on purpose. `moonlit-base-48.css` is just colours with no opinions; `moonlit.css` decides what each colour is for and works on its own, with no need to load the base file. If you want to use the palette in another project, start with the base file.

## Using Moonlit in your project

Each port has its own folder with install steps.

| Use | File |
|---|---|
| Web / CSS | `palette/moonlit.css` (tokens), optionally with `palette/moonlit-base-48.css` (full scale) |
| SCSS | [`ports/scss/_moonlit.scss`](ports/scss) |
| Tailwind | [`ports/tailwind/moonlit.js`](ports/tailwind) |
| Shell (any terminal) | [`ports/shell/moonlit-dark.sh`](ports/shell) |
| kitty | [`ports/kitty/moonlit.conf`](ports/kitty) |
| Alacritty | [`ports/alacritty/moonlit.toml`](ports/alacritty) |
| Any other tool | `palette/moonlit.json` |

In the terminal themes, ANSI colours use the `400` semantic stop as normal and `300` as bright.

## Ports and apps

- **Obsidian:** the Moonlit theme lives at [Ryukabe/obsidian-moonlit](https://github.com/Ryukabe/obsidian-moonlit).

Want Moonlit in another app? Open a port request issue.

## Status and known gaps

- Dark mode only in `v1.0.0`.
- The terminal and Tailwind ports are generated from the palette and have not been tested in the apps yet.
- Muted semantic colours and functional states are still being checked against callouts, tags, and code blocks in Obsidian.

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Ryukabe.

## Credits

The separation between a raw colour scale and semantic tokens is modelled on the architecture of [Flexoki](https://github.com/kepano/flexoki).
