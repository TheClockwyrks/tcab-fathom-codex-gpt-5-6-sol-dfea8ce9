# Fathom

Fathom is a deterministic, browser-only bioluminescent maze chase. Graze plankton in a lightless trench while three hunters respond to light, sound, and flare-light in different ways.

## Run

```sh
npm ci
npm run dev
```

Build the self-contained static site with `npm run build`; output is written to `dist/`. Serve that directory with any static server. All generated URLs are relative, so the build works below any URL base path.

## Controls

- Move: arrows or WASD
- Sonar: Space
- Ink: Shift
- Pause: Escape or P
- Mute: M
- Debug overlay: backtick
- Menus: Up/Down, Enter or Space; Escape returns

The game exposes the deterministic automation surface documented in `specs/instrumentation.md` as `window.__fathom`.
