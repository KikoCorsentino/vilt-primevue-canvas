# PrimeVue Theme Generator

This directory contains utilities for automatically generating PrimeVue themes from your Tailwind CSS color system defined in `app.css`.

## Source of Truth

**`resources/css/app.css`** is the source of truth for all colors. The PrimeVue theme is automatically generated from the HSL color definitions in this file.

## How It Works

1. The generator script (`scripts/generate-primevue-theme.mjs`) reads `app.css`
2. Extracts HSL color values (hue, saturation, lightness)
3. Converts HSL to hex colors
4. Generates the PrimeVue theme configuration
5. Writes to `primevue-theme.js`

## Usage

### Generate Theme Manually

```bash
npm run generate:primevue-theme
```

### When to Run

Run this script whenever you:
- Update primary colors in `app.css` (--primary-h, --primary-s, --primary-l)
- Update surface colors in `app.css` (--surface-h, --surface-s, --surface-l)
- Modify dark mode surface colors
- Change any color definitions in the `:root` or `.dark` blocks

## Color System

The generator extracts:

### Primary Colors
- Base: `--primary-h`, `--primary-s`, `--primary-l`
- Generates shades: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950

### Surface Colors
- Light mode: `--surface-h`, `--surface-s`, `--surface-l` (from `:root`)
- Dark mode: `--surface-l` (from `.dark`)
- Generates shades: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950

## Files

- `resources/js/primevue/primevue-theme.js` - Auto-generated PrimeVue theme (DO NOT EDIT MANUALLY)
- `resources/js/primevue/generate-theme.js` - Utility module for theme generation (can be imported)
- `scripts/generate-primevue-theme.mjs` - Build script for generating theme

## Integration

The generated theme is automatically imported and configured in `resources/js/app.js`:

```javascript
import PrimeVue from 'primevue/config';
import { MyPreset } from './primevue/primevue-theme';
import ToastService from 'primevue/toastservice';

createApp({ render: () => h(App, props) })
    .use(plugin)
    .use(PrimeVue, {
        theme: {
            preset: MyPreset,
            options: {
                darkModeSelector: '.dark',
                cssLayer: {
                    name: 'primevue',
                    order: 'theme, base, primevue',
                },
            },
        },
    })
    .use(ToastService)
    .mount(el);
```

### Configuration Details

- **Preset**: Uses `MyPreset` which extends the Aura theme
- **Dark Mode**: Automatically switches when `.dark` class is on `<html>` element
- **CSS Layer**: PrimeVue styles are placed in a CSS layer for proper cascade order
- **ToastService**: Globally registered for toast notifications

## Theme Structure

The generated theme extends PrimeVue's Aura preset and includes:

### Primary Colors
- Full color scale (50-950) generated from HSL values
- Semantic colors for light and dark modes
- Hover and active states

### Surface Colors
- Light mode surface colors (0-950)
- Dark mode surface colors (0-950)
- Automatically adjusted for proper contrast

### Color Schemes
The theme includes separate color schemes for:
- **Light Mode**: Uses lighter surface colors and darker text
- **Dark Mode**: Uses darker surface colors and lighter text

## Notes

- The generated file includes a comment warning that it's auto-generated
- Always edit colors in `app.css`, never in `primevue-theme.js`
- The script preserves the exact HSL-to-hex conversion logic
- Dark mode colors are automatically generated from the `.dark` block in `app.css`
- After updating colors, run `npm run generate:primevue-theme` and rebuild assets

## Troubleshooting

### Theme Not Updating

1. Regenerate the theme:
   ```bash
   npm run generate:primevue-theme
   ```

2. Rebuild assets:
   ```bash
   npm run build
   # or for development
   npm run dev
   ```

3. Clear browser cache

### Dark Mode Not Working

1. Ensure `.dark` class is on `<html>` element
2. Check that dark mode colors are defined in `app.css` `.dark` block
3. Verify theme includes dark color scheme (check `primevue-theme.js`)

### Colors Don't Match Tailwind

1. Ensure you've run `npm run generate:primevue-theme` after color changes
2. Check that HSL values in `app.css` match your expectations
3. Verify the generated theme file has correct hex values

