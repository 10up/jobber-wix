/**
 * Base URL of the app's own HTTP endpoints in src/api/.
 *
 * @returns {string} The endpoint origin.
 */
export function getAppApiUrl() {
	return new URL(import.meta.url).origin;
}
