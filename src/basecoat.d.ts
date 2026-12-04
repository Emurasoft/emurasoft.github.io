declare module 'basecoat-css/basecoat';
declare module 'basecoat-css/dropdown-menu';
declare module 'basecoat-css/sidebar';

interface Window {
	basecoat?: {
		init(component: string): void;
		initAll(): void;
		start(): void;
	};
}
