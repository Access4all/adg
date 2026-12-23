// Rendered by the `[[_RECOMMENDED_PAGES_]]` placeholder (see `markdown.js`),
// replaced with the cards while compiling the layout
export const RECOMMENDED_PAGES_MARKER = '<!-- recommended-pages -->'

const trimSlashes = url => url.replace(/^\/+|\/+$/g, '')

// Resolve the `recommended_pages` front matter of a page to card data
export const getRecommendedPages = (file, files) => {
  const items = file.frontMatter.recommended_pages || []
  const hasMarker = file.contents.includes(RECOMMENDED_PAGES_MARKER)

  if (items.length > 0 !== hasMarker) {
    throw new Error(
      '`recommended_pages` front matter and `[[_RECOMMENDED_PAGES_]]` placeholder must be used together'
    )
  }

  return items.map(({ url, text }) => {
    const page = files.find(({ data }) => data.url === trimSlashes(url || ''))

    if (!page) {
      throw new Error(`Could not find recommended page "${url}"`)
    }

    return {
      url: `${page.data.url}/`,
      title: page.frontMatter.navigation_title,
      cardText: text || page.frontMatter.card_text,
      lead: page.data.lead
    }
  })
}

// Split content so the cards can be rendered in place of the marker
export const splitAtMarker = contents => {
  const [before, ...after] = contents.toString().split(RECOMMENDED_PAGES_MARKER)

  return { before, after: after.join('') }
}
