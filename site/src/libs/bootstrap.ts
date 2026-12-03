import type { HTMLAttributes } from 'astro/types'
import { getConfig } from '@libs/config'
import { getDocsPath } from '@libs/path'

export function getVersionedBsCssProps() {
  let bsCssLinkHref = '/dist/css/modus-bootstrap'

  if (import.meta.env.PROD) {
    bsCssLinkHref = `${bsCssLinkHref}.min`
  }

  bsCssLinkHref = `${bsCssLinkHref}.css`

  const bsCssLinkProps: HTMLAttributes<'link'> = {
    href: getDocsPath(bsCssLinkHref),
    rel: 'stylesheet'
  }

  return bsCssLinkProps
}

// Bootstrap's JavaScript isn't built in this repository. The docs load the
// upstream `bootstrap` bundle from jsDelivr (see `cdn.js_bundle` in `config.yml`).
export function getBsJsProps() {
  const bsJsLinkProps: HTMLAttributes<'script'> = {
    type: 'module',
    src: getConfig().cdn.js_bundle,
    integrity: getConfig().cdn.js_bundle_hash,
    crossorigin: 'anonymous'
  }

  return bsJsLinkProps
}

// Import map entries for pages that import `@bootstrap` from module scripts.
// `integrity` makes the browser check the CDN bundle's SRI hash for those
// imports too, not only for `<script src>` tags.
export function getBsImportMap(includeAlias = false) {
  const { js_bundle: url, js_bundle_hash: hash } = getConfig().cdn

  return JSON.stringify({
    ...(includeAlias ? { imports: { '@bootstrap': url } } : {}),
    integrity: { [url]: hash }
  })
}
