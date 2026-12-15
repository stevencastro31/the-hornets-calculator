export function RoundToEven(n: number): number {
    const floor = Math.floor(n);
    const fraction = n - floor;
    if (fraction < 0.5) return floor;
    if (fraction > 0.5) return floor + 1;
    return floor % 2 === 0 ? floor : floor + 1;
}

import { mount, unmount, type Component } from "svelte";

// workaround used to utilize svelte components with the tooltip plugin
// I tried but the plugin appears to only accept string values for its content parameter. (beta branch for Svelte 5)
export function ConvertSvelteComponentToRawHTML<Props extends Record<string, any>>(
    component: Component<Props>,
    props: Props
) {
    const target = document.createElement('div');
    const instance = mount(component, { target, props, });
    const html = target.innerHTML;
    unmount(instance);
    return html;
}