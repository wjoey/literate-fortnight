/**
 * Host half of the skin bundle.
 *
 * Everything visual lives in the Client module: one stylesheet scoped by
 * `html[data-dsh-skin='<id>']`, plus a bottom-right menu that switches between
 * the stock skin and every entry registered in the Client's SKINS table.
 * Choosing the stock skin removes the attribute, so nothing is left behind.
 */
export function apply() {}
