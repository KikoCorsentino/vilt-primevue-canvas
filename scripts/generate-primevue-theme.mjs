#!/usr/bin/env node

/**
 * Build script to generate PrimeVue theme from app.css
 * Run with: node scripts/generate-primevue-theme.mjs
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Converts HSL color to hex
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
 * Generates color shades from base HSL values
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
 * Generates PrimeVue theme file content
 */
function generatePrimeVueTheme(cssPath) {
    const colors = parseCssColors(cssPath);

    return `import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

/**
 * Auto-generated PrimeVue theme from app.css
 * Source of truth: resources/css/app.css
 * 
 * This file is auto-generated. Do not edit manually.
 * Run: npm run generate:primevue-theme
 */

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
}

// Main execution
const projectRoot = resolve(__dirname, '..');
const cssPath = join(projectRoot, 'resources/css/app.css');
const outputPath = join(projectRoot, 'resources/js/primevue/primevue-theme.js');

try {
    console.log('🎨 Generating PrimeVue theme from app.css...');
    console.log(`📖 Reading: ${cssPath}`);
    
    const themeContent = generatePrimeVueTheme(cssPath);
    
    writeFileSync(outputPath, themeContent, 'utf-8');
    
    console.log(`✅ PrimeVue theme generated successfully!`);
    console.log(`📝 Output: ${outputPath}`);
    console.log('\n💡 Tip: Run this script whenever you update colors in app.css');
} catch (error) {
    console.error('❌ Error generating PrimeVue theme:', error.message);
    process.exit(1);
}

