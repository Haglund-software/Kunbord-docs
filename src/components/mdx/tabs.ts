export const TAB_PASS = Symbol('tab-pass');

export interface Tabs {
	readonly id: string;
	readonly active: number;
	select(index: number): void;
}

/**
 * <Tabs> renders its children twice: once for the buttons and once for the panels.
 * That way both are in the server-rendered HTML.
 */
export interface TabPass {
	readonly kind: 'button' | 'panel';
	readonly tabs: Tabs;
	next(): number;
}
