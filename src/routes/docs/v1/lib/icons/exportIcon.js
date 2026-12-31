// Builds the icon files that the icon modal offers for download.

export const MIN_SIZE = 8;
export const MAX_SIZE = 4096;

/** Icons are drawn on a 24 × 24 grid */
const VIEW_BOX = 24;

const JPG_QUALITY = 0.95;

/**
 * Return the color as #rrggbb, or null if it is not a hex color
 * @param {string} color - "#f00", "f00", "#ff0000" or "ff0000"
 * @returns {string | null}
 */
export function normalizeHex(color) {
  const digits = String(color).trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{6}$/.test(digits)) return `#${digits}`;
  if (/^[0-9a-f]{3}$/.test(digits)) return `#${digits.replace(/./g, "$&$&")}`;
  return null;
}

/** @param {unknown} size - in pixels */
export function isValidSize(size) {
  return Number.isInteger(size) && Number(size) >= MIN_SIZE && Number(size) <= MAX_SIZE;
}

/**
 * @param {{ path: string, color: string, size: number }} options
 * @returns {string} a standalone SVG file
 */
export function buildSvg({ path, color, size }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${VIEW_BOX} ${VIEW_BOX}"><path fill="${color}" d="${path}"/></svg>`;
}

/**
 * @param {{ name: string, size: number, format: "svg" | "png" | "jpg" }} options
 */
export function fileName({ name, size, format }) {
  return `${name}-${size}.${format}`;
}

/**
 * Draw the icon in a canvas and encode it
 * @param {{ path: string, color: string, size: number, background?: string, format: "png" | "jpg" }} options
 * @returns {Promise<Blob>}
 */
function buildBitmap({ path, color, size, background, format }) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return Promise.reject(new Error("Canvas is not available"));

  // JPG has no transparency: without a background, it would be black
  if (format === "jpg") {
    context.fillStyle = background ?? "#ffffff";
    context.fillRect(0, 0, size, size);
  }

  context.scale(size / VIEW_BOX, size / VIEW_BOX);
  context.fillStyle = color;
  context.fill(new Path2D(path));

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("The image could not be encoded"))),
      format === "jpg" ? "image/jpeg" : "image/png",
      JPG_QUALITY,
    );
  });
}

/**
 * Build the file and hand it to the browser as a download
 * @param {{ name: string, path: string, color: string, size: number, background?: string, format: "svg" | "png" | "jpg" }} options
 */
export async function downloadIcon(options) {
  const blob =
    options.format === "svg"
      ? new Blob([buildSvg(options)], { type: "image/svg+xml" })
      : await buildBitmap({ ...options, format: options.format });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName(options);
  link.click();
  // Let the browser start the download before the URL goes away
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
