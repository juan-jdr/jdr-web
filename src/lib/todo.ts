/** Un texto de `site.ts` que aún es un TODO no debe mostrarse al público. */
export const isTodo = (text: string) => text.trim().startsWith("TODO");
