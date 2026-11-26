// Placeholder illustrations in the brand palette, used until SYJADD supplies
// real field photos taken with consent (PRD §6.2, §7.3). The Google Stitch
// mock-up photos could not be used: their URLs are temporary and no longer load.
//
// To use a real photo: upload it in /admin (or put it in public/images/uploads)
// and replace `placeholder:*` in the content with `/images/uploads/<file>.jpg`.
const PLACEHOLDERS = ['youth', 'education', 'environment', 'handwashing', 'well', 'story'];

/** Turns `placeholder:well` into a local URL; returns any other value unchanged. */
export function img(src: string | undefined): string | undefined {
  if (!src) return undefined;
  if (src.startsWith('placeholder:')) {
    const key = src.slice('placeholder:'.length);
    return `/images/placeholders/${PLACEHOLDERS.includes(key) ? key : 'youth'}.svg`;
  }
  return src;
}
