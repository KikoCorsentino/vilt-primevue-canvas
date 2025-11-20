import { definePreset } from '@primeuix/themes';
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
            50: '#f7f0fe',
            100: '#e6cffc',
            200: '#cc9efa',
            300: '#b36ef7',
            400: '#993df5',
            500: '#8c25f4',
            600: '#730bda',
            700: '#5909aa',
            800: '#400679',
            900: '#260449',
            950: '#1a0330',
        },
        colorScheme: {
            light: {
                primary: {
                    color: '#730bda',
                    inverseColor: '#ffffff',
                    hoverColor: '#5909aa',
                    activeColor: '#400679',
                },
                surface: {
                    0: '#ffffff',
                    50: '#f9fafb',
                    100: '#f3f5f6',
                    200: '#e8eaee',
                    300: '#d3d8de',
                    400: '#b6bec9',
                    500: '#98a4b3',
                    600: '#7b899d',
                    700: '#627084',
                    800: '#4c5767',
                    900: '#363e49',
                    950: '#21252c',
                },
            },
            // dark: {
            //     primary: {
            //         color: '#993df5',
            //         inverseColor: '#1a0330',
            //         hoverColor: '#b36ef7',
            //         activeColor: '#cc9efa',
            //     },
            //     surface: {
            //         0: '#ffffff',
            //         50: '#2b323b',
            //         100: '#23282f',
            //         200: '#1e2329',
            //         300: '#1a1e23',
            //         400: '#16191d',
            //         500: '#111417',
            //         600: '#0f1115',
            //         700: '#0d0f12',
            //         800: '#0b0c0f',
            //         900: '#090a0c',
            //         950: '#070709',
            //     },
            // },
        },
    },
});
