import { describe, expect, it } from 'vitest';
import { resolveImageCompressionSize } from './imageCompression';

describe('resolveImageCompressionSize', () => {
	it('enforces admin limits when user compression is enabled with blank strings', () => {
		const result = resolveImageCompressionSize(
			{ imageCompression: true, imageCompressionSize: { width: '', height: '' } },
			{ file: { image_compression: { width: 2560, height: 2560 } } }
		);
		expect(result).toEqual({ width: 2560, height: 2560 });
	});

	it('enforces admin limits when user compression is enabled with non-numeric or zero values', () => {
		const result = resolveImageCompressionSize(
			{ imageCompression: true, imageCompressionSize: { width: 0, height: 'abc' } },
			{ file: { image_compression: { width: 2560, height: 1920 } } }
		);
		expect(result).toEqual({ width: 2560, height: 1920 });
	});

	it('allows user settings smaller than the admin limit', () => {
		const result = resolveImageCompressionSize(
			{ imageCompression: true, imageCompressionSize: { width: '1024', height: 768 } },
			{ file: { image_compression: { width: 2560, height: 2560 } } }
		);
		expect(result).toEqual({ width: 1024, height: 768 });
	});

	it('clamps user settings that exceed the admin limit', () => {
		const result = resolveImageCompressionSize(
			{ imageCompression: true, imageCompressionSize: { width: 4000, height: 3000 } },
			{ file: { image_compression: { width: 2560, height: 2560 } } }
		);
		expect(result).toEqual({ width: 2560, height: 2560 });
	});

	it('ignores user compression size when settingsEnabled is false', () => {
		const result = resolveImageCompressionSize(
			{ imageCompression: true, imageCompressionSize: { width: 800, height: 600 } },
			{ file: { image_compression: { width: 2560, height: 2560 } } },
			false
		);
		expect(result).toEqual({ width: 2560, height: 2560 });
	});

	it('returns nulls when neither user nor admin compression is configured', () => {
		const result = resolveImageCompressionSize(
			{ imageCompression: false, imageCompressionSize: { width: '', height: '' } },
			{}
		);
		expect(result).toEqual({ width: null, height: null });
	});
});
