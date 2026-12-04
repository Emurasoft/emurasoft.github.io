/**
 * Decoding, encoding, and identity for one source image.
 *
 * PNG, GIF, TIFF, and AVIF become lossless WebP; JPEG becomes WebP at quality
 * 60, because a photograph tolerates lossy compression. A lossless result is
 * then tried at 256 colors and the smaller encoding is written when the change
 * is small enough, as `quantize.ts` describes. An SVG, a lossy WebP, and an
 * animated WebP are copied byte for byte.
 *
 * Every source is normalized to 8-bit sRGB before encoding, embedded ICC
 * profiles are ignored, EXIF orientation is never applied, and no metadata is
 * carried into the output.
 */
import sharp from 'sharp';
import type { Diagnostic, KeyKind, MediaFormat } from './media-key';
import { byteKey, isAnimatedWebp, pixelKey, pixelKeyFromRaw, sniffFormat } from './media-key';
import { describeError } from './media-shared';
import type { QuantizeOutcome, QuantizeRejection } from './quantize';
import { isLosslessWebp, optimizeLosslessWebp } from './quantize';

/** The WebP settings for a lossless source. */
export interface LosslessWebpOptions {
	lossless: true;
	effort: 6;
}

/** The WebP settings for a photograph, which tolerates lossy compression. */
export interface LossyWebpOptions {
	quality: 60;
	effort: 4;
}

export type WebpOptions = LosslessWebpOptions | LossyWebpOptions;

/** The metadata fields the converter reads; sharp reports more. */
export interface ImageMetadata {
	width?: number;
	height?: number;
	format?: string;
	compression?: string;
	orientation?: number;
	pages?: number;
}

/** A source image read and encoded into the exact bytes a run would write. */
export interface PreparedImage {
	/** The exact bytes that would be written. */
	bytes: Buffer;
	/** The format the source arrived in, detected by content. */
	format: MediaFormat;
	outputFormat: 'webp' | 'svg';
	kind: KeyKind;
	key: string;
	width?: number;
	height?: number;
	animated: boolean;
	/** Whether these bytes are the 256-color encoding rather than the baseline. */
	quantized?: boolean;
	/** The share of pixels the 256-color encoding changed, when it was measured. */
	changedFraction?: number;
	/** Why the 256-color encoding was not written, when it was tried and rejected. */
	rejection?: QuantizeRejection;
}

/** A source the converter cannot turn into a WebP or copy through. */
export class ImageError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'ImageError';
	}
}

/** The formats this sharp build decodes, keyed the way `metadata()` reports them. */
const DECODED_FORMATS: string[] = ['png', 'jpeg', 'gif', 'tiff', 'heif'];

/** Formats that are recognized but cannot be converted. */
const REJECTED_FORMATS: MediaFormat[] = ['pdf', 'jxl', 'jp2'];

/** Returns the WebP settings for a source format: photographs are lossy, the rest lossless. */
export const webpOptionsFor = (format: string): WebpOptions => {
	if (format === 'jpeg') {
		return { quality: 60, effort: 4 };
	}
	return { lossless: true, effort: 6 };
};

const isDecodedFormat = (value: string | undefined): value is MediaFormat =>
	value !== undefined && DECODED_FORMATS.some((format) => format === value);

const assertConvertible = (format: MediaFormat, sourcePath: string): void => {
	if (format === 'bmp') {
		throw new ImageError(`BMP is not supported by this sharp build: ${sourcePath}`);
	}
	if (REJECTED_FORMATS.some((rejected) => rejected === format)) {
		throw new ImageError(`unsupported image format "${format}": ${sourcePath}`);
	}
};

const readMetadata = async (bytes: Buffer, sourcePath: string): Promise<ImageMetadata> => {
	try {
		const metadata: ImageMetadata = await sharp(bytes, { failOn: 'warning', ignoreIcc: true }).metadata();
		return metadata;
	} catch (error) {
		throw new ImageError(`cannot decode image: ${sourcePath}: ${describeError(error)}`);
	}
};

const assertDecoded = (metadata: ImageMetadata, sourcePath: string): MediaFormat => {
	const format = metadata.format;
	if (format === 'heif' && metadata.compression !== 'av1') {
		throw new ImageError(`unsupported image format "heif": ${sourcePath}`);
	}
	if (!isDecodedFormat(format)) {
		const shown = format ?? 'unknown';
		throw new ImageError(`unsupported image format "${shown}": ${sourcePath}`);
	}
	return format;
};

const assertSingleFrame = (metadata: ImageMetadata, sourcePath: string, format: MediaFormat): void => {
	const pages = metadata.pages ?? 1;
	if (pages <= 1) {
		return;
	}
	if (format === 'gif') {
		throw new ImageError(`animated GIFs are not supported: ${sourcePath}`);
	}
	throw new ImageError(`multi-page ${format} images are not supported (${pages} pages): ${sourcePath}`);
};

const warnAboutOrientation = (metadata: ImageMetadata, sourcePath: string, onDiagnostic: Diagnostic): void => {
	if (metadata.orientation !== undefined && metadata.orientation !== 1) {
		onDiagnostic(`warning: EXIF orientation is not applied: ${sourcePath}`);
	}
};

const encodeWebp = async (
	bytes: Buffer,
	metadata: ImageMetadata,
	sourcePath: string,
	options: WebpOptions,
): Promise<Buffer> => {
	let encoded: { data: Buffer; info: { width: number; height: number } };
	try {
		encoded = await sharp(bytes, { failOn: 'warning', ignoreIcc: true })
			.toColourspace('srgb')
			.webp(options)
			.toBuffer({ resolveWithObject: true });
	} catch (error) {
		throw new ImageError(`cannot encode WebP: ${sourcePath}: ${describeError(error)}`);
	}
	const expectedWidth = metadata.width;
	const expectedHeight = metadata.height;
	if (expectedWidth !== undefined && expectedHeight !== undefined) {
		if (encoded.info.width !== expectedWidth || encoded.info.height !== expectedHeight) {
			throw new ImageError(
				`encoded WebP is ${encoded.info.width}x${encoded.info.height}, ` +
					`source is ${expectedWidth}x${expectedHeight}: ${sourcePath}`,
			);
		}
	}
	return encoded.data;
};

const writtenPixelKey = async (
	bytes: Buffer,
	sourcePath: string,
): Promise<{ key: string; width: number; height: number }> => {
	try {
		return await pixelKey(bytes);
	} catch (error) {
		throw new ImageError(`cannot decode image: ${sourcePath}: ${describeError(error)}`);
	}
};

/**
 * Applies the 256-color rule, keeping the baseline when the quantizer fails, so
 * a quantization problem never stops an image from being written.
 */
const optimizeOrFallback = async (
	baseline: Buffer,
	sourceBytes: number,
	sourcePath: string,
	onDiagnostic: Diagnostic,
	baselineEncodedHere = false,
): Promise<QuantizeOutcome> => {
	try {
		return await optimizeLosslessWebp(baseline, sourceBytes, baselineEncodedHere);
	} catch (error) {
		onDiagnostic(`warning: skipped quantization: ${sourcePath}: ${describeError(error)}`);
		return { bytes: baseline, quantized: false };
	}
};

/** Builds the result of a still WebP, with the chosen bytes and how they were chosen. */
const pixelPrepared = async (
	bytes: Buffer,
	format: MediaFormat,
	sourcePath: string,
	outcome?: QuantizeOutcome,
): Promise<PreparedImage> => {
	let key: string;
	let width: number;
	let height: number;
	if (outcome?.pixels === undefined) {
		const computed = await writtenPixelKey(outcome?.bytes ?? bytes, sourcePath);
		key = computed.key;
		width = computed.width;
		height = computed.height;
	} else {
		key = pixelKeyFromRaw(outcome.pixels);
		width = outcome.pixels.width;
		height = outcome.pixels.height;
	}
	const prepared: PreparedImage = {
		bytes: outcome?.bytes ?? bytes,
		format,
		outputFormat: 'webp',
		kind: 'pixel',
		key,
		width,
		height,
		animated: false,
	};
	if (outcome !== undefined) {
		prepared.quantized = outcome.quantized;
		prepared.changedFraction = outcome.changedFraction;
		prepared.rejection = outcome.rejection;
	}
	return prepared;
};

/**
 * Reads a source into the exact bytes a run would write, with the identity that
 * decides whether the picture is already in the destination. Every lossless
 * result, and a lossless WebP source, is subject to the 256-color rule;
 * `sourceBytes` is the source file's own size, which is what the rule's 100 KB
 * clause tests.
 */
export const prepareImage = async (
	bytes: Buffer,
	sourcePath: string,
	onDiagnostic: Diagnostic,
): Promise<PreparedImage> => {
	const format = sniffFormat(bytes);
	if (format === 'svg') {
		return { bytes, format, outputFormat: 'svg', kind: 'byte', key: byteKey(bytes), animated: false };
	}
	if (format === 'webp') {
		if (isAnimatedWebp(bytes)) {
			return { bytes, format, outputFormat: 'webp', kind: 'byte', key: byteKey(bytes), animated: true };
		}
		if (!isLosslessWebp(bytes)) {
			return pixelPrepared(bytes, format, sourcePath);
		}
		const outcome = await optimizeOrFallback(bytes, bytes.length, sourcePath, onDiagnostic);
		return pixelPrepared(bytes, format, sourcePath, outcome);
	}
	assertConvertible(format, sourcePath);
	const metadata = await readMetadata(bytes, sourcePath);
	const sourceFormat = assertDecoded(metadata, sourcePath);
	assertSingleFrame(metadata, sourcePath, sourceFormat);
	warnAboutOrientation(metadata, sourcePath, onDiagnostic);
	const options = webpOptionsFor(sourceFormat);
	const encoded = await encodeWebp(bytes, metadata, sourcePath, options);
	if (!('lossless' in options)) {
		return pixelPrepared(encoded, sourceFormat, sourcePath);
	}
	const outcome = await optimizeOrFallback(encoded, bytes.length, sourcePath, onDiagnostic, true);
	return pixelPrepared(encoded, sourceFormat, sourcePath, outcome);
};
