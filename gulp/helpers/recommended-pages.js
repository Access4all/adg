import path from 'node:path'

// Rendered by the `[[_RECOMMENDED_PAGES_]]` placeholder (see `markdown.js`),
// replaced with the cards while compiling the layout
export const RECOMMENDED_PAGES_MARKER = '<!-- recommended-pages -->'

const trimSlashes = url => url.replace(/^\/+|\/+$/g, '')

// Resolve the `recommended_pages` front matter of a page to card data
export const getRecommendedPages = (file, files) => {
  const items = file.frontMatter.recommended_pages || []
  const markerCount =
    file.contents.toString().split(RECOMMENDED_PAGES_MARKER).length - 1

  if (markerCount > 1) {
    throw new Error(
      '`[[_RECOMMENDED_PAGES_]]` placeholder can only be used once per page'
    )
  }

  if (items.length > 0 !== markerCount > 0) {
    throw new Error(
      '`recommended_pages` front matter and `[[_RECOMMENDED_PAGES_]]` placeholder must be used together'
    )
  }

  return items.map(({ url, text }) => {
    if (!url) {
      throw new Error('Every item in `recommended_pages` needs a `url`')
    }

    const page = files.find(
      ({ path: filePath, data }) =>
        // Special pages like `__404.md` share their URL with the home page
        !path.basename(filePath).startsWith('__') &&
        data.url === trimSlashes(url)
    )

    if (!page) {
      throw new Error(`Could not find recommended page "${url}"`)
    }

    return {
      // The home page has an empty URL
      url: page.data.url ? `${page.data.url}/` : '',
      title: page.frontMatter.navigation_title,
      cardText: text || page.frontMatter.card_text,
      lead: page.data.lead
    }
  })
}

// Split content so the cards can be rendered in place of the marker
export const splitAtMarker = contents => {
  const [before, after] = contents.toString().split(RECOMMENDED_PAGES_MARKER)

  return { before, after }
}
