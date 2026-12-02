const parsePositiveDimension = (value: unknown): number | null => {
	if (value === null || value === undefined || value === '') {
		return null;
	}
	const parsed = Number(value);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

/**
 * Resolve effective image compression dimensions, ensuring blank or invalid user
 * settings cannot bypass admin-configured upper bounds.
 */
export const resolveImageCompressionSize = (
	settings: {
		imageCompression?: boolean;
		imageCompressionSize?: { width?: unknown; height?: unknown };
	} = {},
	config: {
		file?: { image_compression?: { width?: unknown; height?: unknown } };
	} = {},
	settingsEnabled = settings?.imageCompression ?? false
): { width: number | null; height: number | null } => {
	const configWidth = parsePositiveDimension(config?.file?.image_compression?.width);
	const configHeight = parsePositiveDimension(config?.file?.image_compression?.height);

	if (!settingsEnabled && !configWidth && !configHeight) {
		return { width: null, height: null };
	}

	let width = settingsEnabled
		? parsePositiveDimension(settings?.imageCompressionSize?.width)
		: null;
	let height = settingsEnabled
		? parsePositiveDimension(settings?.imageCompressionSize?.height)
		: null;

	if (configWidth !== null && (width === null || width > configWidth)) {
		width = configWidth;
	}
	if (configHeight !== null && (height === null || height > configHeight)) {
		height = configHeight;
	}

	return { width, height };
};
