// rollup.config.js

import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import { terser } from 'rollup-plugin-terser';

export default {
    input: 'main.js',          // Source file
    output: {
        file: 'bundle.min.js',   // Output bundle
        format: 'iife',          // Makes it global
        name: 'ThreeGSAPBundle'  // Optional global name
    },
    plugins: [
        resolve(),               // Resolve node_modules
        commonjs(),              // Convert CommonJS to ES6
        terser()                 // Minify
    ]
};
