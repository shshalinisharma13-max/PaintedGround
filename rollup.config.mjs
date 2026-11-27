import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';

export default {
	input: 'host-src/main.js',
	output: {
		file: 'host/bundle.js',
		format: 'iife',
		sourcemap: false
	},
	plugins: [
		resolve({ browser: true }),
		commonjs(),
		json()
	]
};
