/**
 * The 256-color rule for lossless WebP.
 *
 * A lossless WebP of a screenshot often carries far more colors than the
 * picture needs, so the same picture reduced to 256 colors is usually much
 * smaller. It is not always a faithful copy, so the smaller encoding is written
 * only when the change is small enough to accept:
 *
 *   quantized is smaller than the original
 *   AND (changed pixels < 5%
 *        OR (the source file is over 100 KB AND changed pixels <= 15%))
 */
import sharp from 'sharp';
import type { RawPixels } from './media-key';

/** The maximum number of palette entries, which is also libimagequant's limit. */
export const QUANTIZE_COLOURS = 256;

/** The largest share of pixels that may change without the source being large. */
export const QUANTIZE_MAX_CHANGED_FRACTION = 0.05;

/** A source file over this many bytes may change more pixels than a small one. */
export const QUANTIZE_LARGE_SOURCE_BYTES = 102400;

/** The most a source over QUANTIZE_LARGE_SOURCE_BYTES may change, which keeps 85% of its pixels. */
export const QUANTIZE_LARGE_MAX_CHANGED_FRACTION = 0.15;

const QUANTIZE_DITHER = 1;
const QUANTIZE_EFFORT = 6;
const CHANNELS = 4;
const RIFF_HEADER_BYTES = 12;
const CHUNK_HEADER_BYTES = 8;

/** Why the rule kept the baseline instead of the quantized encoding. */
export type QuantizeRejection = 'larger' | 'changed-pixels';

export interface QuantizeOutcome {
	/** The bytes to write: the candidate when the rule keeps it, otherwise the baseline. */
	bytes: Buffer;
	quantized: boolean;
	/** The share of pixels the 256-color encoding changed, when it was measured. */
	changedFraction?: number;
	rejection?: QuantizeRejection;
	/** The decoded pixels of `bytes`, so the caller can key the image without decoding it again. */
	pixels?: RawPixels;
}

/**
 * Reports whether a WebP stores its pixels losslessly. A lossy file carries a
 * `VP8 ` bitstream chunk and a lossless one carries `VP8L`; a `VP8X` extended
 * file wraps the bitstream, so the chunk list is walked rather than read from a
 * fixed offset.
 */
export const isLosslessWebp = (bytes: Buffer): boolean => {
	if (bytes.length < RIFF_HEADER_BYTES) {
		return false;
	}
	if (bytes.toString('latin1', 0, 4) !== 'RIFF' || bytes.toString('latin1', 8, 12) !== 'WEBP') {
		return false;
	}
	let offset = RIFF_HEADER_BYTES;
	while (offset + CHUNK_HEADER_BYTES <= bytes.length) {
		const type = bytes.toString('latin1', offset, offset + 4);
		if (type === 'VP8L') {
			return true;
		}
		if (type === 'VP8 ') {
			return false;
		}
		const size = bytes.readUInt32LE(offset + 4);
		// A chunk's payload is padded to an even length.
		offset += CHUNK_HEADER_BYTES + size + (size % 2);
	}
	return false;
};

const rawPixels = async (bytes: Buffer): Promise<RawPixels> => {
	const { data, info } = await sharp(bytes, { failOn: 'warning' })
		.toColourspace('srgb')
		.ensureAlpha()
		.raw({ depth: 'uchar' })
		.toBuffer({ resolveWithObject: true });
	return { data, width: info.width, height: info.height, channels: 4 };
};

/**
 * The share of pixels that differ between two decoded images. A pixel counts as
 * changed when any of its four channels differs. Images of different sizes are
 * reported as entirely changed, so a mismatch is never mistaken for a small
 * change.
 */
const changedPixels = (before: RawPixels, after: RawPixels): number => {
	if (before.width !== after.width || before.height !== after.height) {
		return 1;
	}
	const pixels = before.width * before.height;
	if (pixels === 0) {
		return 1;
	}
	let changed = 0;
	for (let index = 0; index < before.data.length; index += CHANNELS) {
		if (
			before.data[index] !== after.data[index] ||
			before.data[index + 1] !== after.data[index + 1] ||
			before.data[index + 2] !== after.data[index + 2] ||
			before.data[index + 3] !== after.data[index + 3]
		) {
			changed += 1;
		}
	}
	return changed / pixels;
};

/**
 * The share of pixels that differ between two images, counted by decoded
 * pixels so the container and the compression cannot matter.
 */
export const changedPixelFraction = async (left: Buffer, right: Buffer): Promise<number> =>
	changedPixels(await rawPixels(left), await rawPixels(right));

/**
 * The candidate's pixels reduced to a palette. A palette PNG is sharp's only
 * route to libimagequant, because WebP output has no palette option of its own.
 * It is built from already-decoded pixels so the baseline is not decoded again.
 */
const palettePng = async (pixels: RawPixels): Promise<Buffer> =>
	sharp(pixels.data, { raw: { width: pixels.width, height: pixels.height, channels: pixels.channels } })
		.toColourspace('srgb')
		.png({ palette: true, colours: QUANTIZE_COLOURS, dither: QUANTIZE_DITHER })
		.toBuffer();

/** Encodes the palette PNG losslessly, which is the candidate the rule weighs. */
const paletteWebp = async (palette: Buffer): Promise<Buffer> =>
	sharp(palette, { failOn: 'warning' })
		.toColourspace('srgb')
		.webp({ lossless: true, effort: QUANTIZE_EFFORT })
		.toBuffer();

/**
 * Reports whether a 256-color encoding that changes `changedFraction` of its
 * pixels may be written. A change under 5% is always acceptable; a source file
 * over QUANTIZE_LARGE_SOURCE_BYTES may give up more pixels, but must still keep
 * at least 85% of them.
 */
export const quantizedChangeAcceptable = (changedFraction: number, sourceBytes: number): boolean =>
	changedFraction < QUANTIZE_MAX_CHANGED_FRACTION ||
	(sourceBytes > QUANTIZE_LARGE_SOURCE_BYTES && changedFraction <= QUANTIZE_LARGE_MAX_CHANGED_FRACTION);

/**
 * Applies the 256-color rule to a lossless WebP. `sourceBytes` is the size of
 * the file the encoding started from, which is what the 100 KB clause tests.
 *
 * The baseline is itself lossless, so comparing it with the candidate is the
 * same as comparing the original picture with the candidate; no third decode is
 * needed. Both images are decoded once here, and the chosen pixels are returned
 * so the caller keys them without decoding again.
 *
 * The pixel comparison runs before the candidate is encoded. An encoding the
 * rule would reject for its change never pays for the expensive WebP encode,
 * and a candidate that reproduces the pixels exactly cannot beat a baseline this
 * encoder just wrote, which is what `baselineEncodedHere` says. An external
 * baseline may be a low-effort encoding the candidate can still beat, so it is
 * always encoded for the size comparison.
 */
export const optimizeLosslessWebp = async (
	baseline: Buffer,
	sourceBytes: number,
	baselineEncodedHere = false,
): Promise<QuantizeOutcome> => {
	const baselinePixels = await rawPixels(baseline);
	const palette = await palettePng(baselinePixels);
	const candidatePixels = await rawPixels(palette);
	const changedFraction = changedPixels(baselinePixels, candidatePixels);
	if (changedFraction === 0 && baselineEncodedHere) {
		return { bytes: baseline, quantized: false, rejection: 'larger', pixels: baselinePixels };
	}
	if (!quantizedChangeAcceptable(changedFraction, sourceBytes)) {
		return {
			bytes: baseline,
			quantized: false,
			changedFraction,
			rejection: 'changed-pixels',
			pixels: baselinePixels,
		};
	}
	const candidate = await paletteWebp(palette);
	if (candidate.length >= baseline.length) {
		return { bytes: baseline, quantized: false, rejection: 'larger', pixels: baselinePixels };
	}
	return { bytes: candidate, quantized: true, changedFraction, pixels: candidatePixels };
};
