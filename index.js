/**
 * Host half of the Uyghur RTL/LTR plugin.
 *
 * Serves the bundled UKIJ CJK TrueType font from a local Host route so the
 * browser half can load it on machines where UKIJ CJK is not installed.
 * When the Host has no web server (for example an Electron file:// shell),
 * the browser half still falls back to the locally installed UKIJ CJK font.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const FONT_PATH = fileURLToPath(new URL('./assets/UKIJCJK.ttf', import.meta.url))
const FONT_ROUTE = '/uyghur-rtl/font/UKIJCJK.ttf'

let cachedFont

function loadFont() {
  if (cachedFont === undefined) cachedFont = readFileSync(FONT_PATH)
  return cachedFont
}

/** Register the font route on the optional web server carrier. */
export function apply(ctx) {
  ctx.inject(['webServer'], (webCtx) => {
    webCtx.effect(() => webCtx.webServer.register({
      kind: 'exact',
      path: FONT_ROUTE,
      resource: (request) => {
        const method = request.method.toUpperCase()
        if (method !== 'GET' && method !== 'HEAD') {
          return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } })
        }
        const font = loadFont()
        const headers = {
          'content-type': 'font/ttf',
          'content-length': String(font.byteLength),
          'cache-control': 'public, max-age=604800',
          'access-control-allow-origin': '*',
          'x-content-type-options': 'nosniff',
        }
        return new Response(method === 'HEAD' ? null : font, { status: 200, headers })
      },
    }), 'uyghur-rtl: font route')
  })
}
