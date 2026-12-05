# Moonlit

A dark Obsidian theme with a softly glowing moon.

> Work in progress. The colour palette and styling are still being built.

## Install (manual)

1. Download `theme.css` and `manifest.json` from the latest release.
2. Put them in `<your vault>/.obsidian/themes/Moonlit/`.
3. In Obsidian, open Settings, then Appearance, and select Moonlit.

## Settings

Moonlit works on its own. The optional [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin adds a toggle to swap the moon on the empty view for Obsidian's normal shortcuts.

## Development

```
npm install
cp .env.example .env   # set OBSIDIAN_PATH to your vault's themes/Moonlit folder
npm run dev            # watch src/ and rebuild on every change
npm run build          # one-off build
```

Source lives in `src/scss/`. The build writes `theme.css` (minified, used by Obsidian) and `ml.css` (unminified, for reading).

## License

MIT, see [LICENSE](LICENSE).
