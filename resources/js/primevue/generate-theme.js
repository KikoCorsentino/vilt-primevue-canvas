import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Converts HSL color to hex
 * @param {number} h - Hue (0-360)
 * @param {number} s - Saturation (0-100)
 * @param {number} l - Lightness (0-100)
 * @returns {string} Hex color code
 */
function hslToHex(h, s, l) {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color)
            .toString(16)
            .padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
}

/**
 * Parses HSL string and converts to hex
 * @param {string} hslString - HSL string like "hsl(270 90% 55%)" or "hsl(var(--primary-h) var(--primary-s) 55%)"
 * @param {Object} variables - CSS variable values
 * @returns {string} Hex color code
 */
function parseHslToHex(hslString, variables = {}) {
    // Extract HSL values from string
    const hslMatch = hslString.match(/hsl\(([^)]+)\)/);
    if (!hslMatch) {
        throw new Error(`Invalid HSL format: ${hslString}`);
    }

    const values = hslMatch[1]
        .trim()
        .split(/\s+/)
        .map((v) => v.trim());

    // Parse hue
    let h = 0;
    if (values[0].startsWith('var(--')) {
        const varName = values[0].match(/var\(--([^)]+)\)/)[1];
        h = variables[varName] || 0;
    } else {
        h = parseFloat(values[0]);
    }

    // Parse saturation
    let s = 0;
    if (values[1].startsWith('var(--')) {
        const varName = values[1].match(/var\(--([^)]+)\)/)[1];
        s = parseFloat(variables[varName] || '0');
    } else {
        s = parseFloat(values[1]);
    }

    // Parse lightness
    let l = 0;
    if (values[2].startsWith('var(--')) {
        const varName = values[2].match(/var\(--([^)]+)\)/)[1];
        l = parseFloat(variables[varName] || '0');
    } else {
        l = parseFloat(values[2]);
    }

    return hslToHex(h, s, l);
}

/**
 * Generates color shades from base HSL values
 * @param {number} h - Hue
 * @param {number} s - Saturation
 * @param {number[]} lightnessValues - Array of lightness values for each shade
 * @returns {Object} Object with shade numbers as keys and hex colors as values
 */
function generateColorShades(h, s, lightnessValues) {
    const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
    const result = {};

    lightnessValues.forEach((l, index) => {
        if (shades[index] !== undefined) {
            result[shades[index]] = hslToHex(h, s, l);
        }
    });

    return result;
}

/**
 * Parses CSS file and extracts color variables
 * @param {string} cssPath - Path to CSS file
 * @returns {Object} Parsed color values
 */
function parseCssColors(cssPath) {
    const cssContent = readFileSync(cssPath, 'utf-8');

    // Extract CSS variable values from :root
    const rootMatch = cssContent.match(/:root\s*\{([^}]+)\}/s);
    if (!rootMatch) {
        throw new Error('Could not find :root block in CSS file');
    }

    const rootContent = rootMatch[1];

    // Extract primary color variables
    const primaryH = parseInt(rootContent.match(/--primary-h:\s*(\d+)/)?.[1] || '270');
    const primaryS = parseFloat(rootContent.match(/--primary-s:\s*(\d+)%/)?.[1] || '90');
    const primaryL = parseFloat(rootContent.match(/--primary-l:\s*(\d+)%/)?.[1] || '55');

    // Extract surface color variables
    const surfaceH = parseInt(rootContent.match(/--surface-h:\s*(\d+)/)?.[1] || '215');
    const surfaceS = parseFloat(rootContent.match(/--surface-s:\s*(\d+)%/)?.[1] || '15');
    const surfaceL = parseFloat(rootContent.match(/--surface-l:\s*(\d+)%/)?.[1] || '96');

    // Extract dark mode surface lightness
    const darkMatch = cssContent.match(/\.dark\s*\{([^}]+)\}/s);
    const darkSurfaceL = darkMatch
        ? parseFloat(darkMatch[1].match(/--surface-l:\s*(\d+)%/)?.[1] || '14')
        : 14;

    // Generate primary color shades (light mode)
    const primaryLightness = [97, 90, 80, 70, 60, 55, 45, 35, 25, 15, 10];
    const primaryShades = generateColorShades(primaryH, primaryS, primaryLightness);

    // Generate surface color shades (light mode)
    const surfaceLightness = [98, 96, 92, 85, 75, 65, 55, 45, 35, 25, 15];
    const surfaceShades = generateColorShades(surfaceH, surfaceS, surfaceLightness);

    // Generate surface color shades (dark mode)
    const darkSurfaceLightness = [20, 16, 14, 12, 10, 8, 7, 6, 5, 4, 3];
    const darkSurfaceShades = generateColorShades(surfaceH, surfaceS, darkSurfaceLightness);

    return {
        primary: {
            h: primaryH,
            s: primaryS,
            l: primaryL,
            shades: primaryShades,
        },
        surface: {
            h: surfaceH,
            s: surfaceS,
            l: surfaceL,
            shades: surfaceShades,
            darkShades: darkSurfaceShades,
        },
    };
}

/**
 * Generates PrimeVue theme configuration
 * @param {string} cssPath - Path to CSS file (defaults to app.css)
 * @returns {string} Generated theme file content
 */
export function generatePrimeVueTheme(cssPath = null) {
    const defaultCssPath = join(__dirname, '../../css/app.css');
    const filePath = cssPath || defaultCssPath;

    const colors = parseCssColors(filePath);

    const themeContent = `import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '${colors.primary.shades[50]}',
            100: '${colors.primary.shades[100]}',
            200: '${colors.primary.shades[200]}',
            300: '${colors.primary.shades[300]}',
            400: '${colors.primary.shades[400]}',
            500: '${colors.primary.shades[500]}',
            600: '${colors.primary.shades[600]}',
            700: '${colors.primary.shades[700]}',
            800: '${colors.primary.shades[800]}',
            900: '${colors.primary.shades[900]}',
            950: '${colors.primary.shades[950]}',
        },
        colorScheme: {
            light: {
                primary: {
                    color: '${colors.primary.shades[600]}',
                    inverseColor: '#ffffff',
                    hoverColor: '${colors.primary.shades[700]}',
                    activeColor: '${colors.primary.shades[800]}',
                },
                surface: {
                    0: '#ffffff',
                    50: '${colors.surface.shades[50]}',
                    100: '${colors.surface.shades[100]}',
                    200: '${colors.surface.shades[200]}',
                    300: '${colors.surface.shades[300]}',
                    400: '${colors.surface.shades[400]}',
                    500: '${colors.surface.shades[500]}',
                    600: '${colors.surface.shades[600]}',
                    700: '${colors.surface.shades[700]}',
                    800: '${colors.surface.shades[800]}',
                    900: '${colors.surface.shades[900]}',
                    950: '${colors.surface.shades[950]}',
                },
            },
            dark: {
                primary: {
                    color: '${colors.primary.shades[400]}',
                    inverseColor: '${colors.primary.shades[950]}',
                    hoverColor: '${colors.primary.shades[300]}',
                    activeColor: '${colors.primary.shades[200]}',
                },
                surface: {
                    0: '#ffffff',
                    50: '${colors.surface.darkShades[50]}',
                    100: '${colors.surface.darkShades[100]}',
                    200: '${colors.surface.darkShades[200]}',
                    300: '${colors.surface.darkShades[300]}',
                    400: '${colors.surface.darkShades[400]}',
                    500: '${colors.surface.darkShades[500]}',
                    600: '${colors.surface.darkShades[600]}',
                    700: '${colors.surface.darkShades[700]}',
                    800: '${colors.surface.darkShades[800]}',
                    900: '${colors.surface.darkShades[900]}',
                    950: '${colors.surface.darkShades[950]}',
                },
            },
        },
    },
});
`;

    return themeContent;
}

// If run directly, generate and write the theme file
if (import.meta.url === `file://${process.argv[1]}`) {
    const themeContent = generatePrimeVueTheme();
    const outputPath = join(__dirname, 'primevue-theme.js');
    const { writeFileSync } = await import('fs');
    writeFileSync(outputPath, themeContent, 'utf-8');
    console.log(`✅ PrimeVue theme generated successfully at ${outputPath}`);
}

