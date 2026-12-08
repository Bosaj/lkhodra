// GitHub Pages serves the site from a sub-path (https://bosaj.github.io/lkhodra/), so a root
// path such as /images/produce/x.jpg points outside the site and the photo is missing. Root
// paths are resolved against Vite's base instead; full URLs are returned unchanged.
export function assetUrl(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  return `${import.meta.env.BASE_URL}${path.slice(1)}`
}
