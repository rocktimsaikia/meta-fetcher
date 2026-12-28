/**
 * Resolve an icon against the final URL of the page, including redirects.
 */
const createValidUri = (pageUrl: string, path: string): string | undefined => {
	try {
		return new URL(path, pageUrl).href;
	} catch {
		// A malformed icon should not prevent reading the rest of the head.
		return undefined;
	}
};

export default createValidUri;
