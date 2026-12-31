// Resolve files served from the public/ folder regardless of the deploy
// sub-path. Works with base: './' (GitHub Pages project sites such as
// https://user.github.io/MS/) and with base: '/' (local dev, Vercel, Netlify).
export function publicPath(file) {
  const base = import.meta.env.BASE_URL || "/";
  const clean = String(file).replace(/^\/+/, "");

  // Relative base ("./" or ".") -> resolve relative to the document URL.
  if (base === "./" || base === "." || base === "") {
    return "./" + clean;
  }

  // Absolute base such as "/" or "/MS/"
  return base.replace(/\/+$/, "") + "/" + clean;
}

export default publicPath;
