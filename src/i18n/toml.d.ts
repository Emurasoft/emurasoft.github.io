/**
 * Vite turns `.toml` imports into ES modules (see `src/integrations/toml.ts`).
 * The parsed value is narrowed in `messages.ts`; the validator in
 * `src/i18n/validate.ts` is the runtime authority for its shape.
 */
declare module '*.toml' {
	const value: unknown;
	export default value;
}
