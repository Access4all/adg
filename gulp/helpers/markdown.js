import path from 'node:path'
import markdownIt from 'markdown-it'
import iterator from 'markdown-it-for-inline'
import regexp from 'markdown-it-regexp'
import abbr from 'markdown-it-abbr'
import attrs from 'markdown-it-attrs'
import deflist from 'markdown-it-deflist'
import kbd from 'markdown-it-kbd'
import samp from 'markdown-it-samp'
import responsive from '@gerhobbelt/markdown-it-responsive'
import replacements from 'markdown-it-replacements'
import toc from 'markdown-it-toc-done-right'
import * as examples from './examples.js'
import { RECOMMENDED_PAGES_MARKER } from './recommended-pages.js'

const plugins = {
  iterator,
  regexp,
  abbr,
  attrs,
  deflist,
  kbd,
  samp,
  responsive,
  replacements,
  toc
}

plugins.replacements.replacements.push({
  name: 'right-arrow',
  re: /->/g,
  sub: () => '→',
  default: true
})

plugins.replacements.replacements.push({
  name: 'left-arrow',
  re: /<-/g,
  sub: () => '←',
  default: true
})

const slugify = text => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w-]+/g, '') // Remove all non-word chars
    .replace(/--+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, '') // Trim - from end of text
}

export default rootDir => filePath => {
  const markdown = markdownIt({
    html: true,
    linkify: true,
    typography: true
  })

  markdown.validateLink = url => {
    const BAD_PROTO_RE = /^(vbscript|file|data):/
    const GOOD_DATA_RE = /^data:image\/(gif|png|jpeg|webp);/

    const str = url.trim().toLowerCase()

    return BAD_PROTO_RE.test(str) ? !!GOOD_DATA_RE.test(str) : true
  }

  return (
    markdown
      .use(plugins.abbr)
      .use(plugins.attrs)
      .use(plugins.deflist)
      .use(plugins.kbd)
      .use(plugins.samp)
      .use(plugins.replacements)
      .use(plugins.responsive, {
        responsive: {
          srcset: {
            '*': [
              {
                width: 680,
                rename: {
                  suffix: '-large'
                }
              },
              {
                width: 546,
                rename: {
                  suffix: '-medium'
                }
              },
              {
                width: 340,
                rename: {
                  suffix: '-small'
                }
              }
            ]
          },
          sizes: {
            '*': '(max-width: 399px) 85vw, (min-width: 400px) 73vw'
          }
        }
      })
      .use(
        plugins.iterator,
        'add_link_title',
        'link_open',
        function (tokens, idx) {
          const title = tokens[idx].attrGet('title')

          if (title) {
            return
          }

          const href = tokens[idx].attrGet('href')
          const metaTitle = examples.getTitle(href)

          if (!metaTitle) {
            return
          }

          tokens[idx].attrSet('title', metaTitle)
        }
      )
      .use(() => {
        // Add unique IDs to each heading.
        let uniqueIds = {}
        markdown.core.ruler.push('manipulate_heading_anchor', state => {
          for (let i = 0; i < state.tokens.length; i++) {
            let token = state.tokens[i]
            if (['heading_open'].includes(token.type)) {
              if (token.tag !== 'h1') {
                let heading_anchor = slugify(state.tokens[i + 1].content)
                if (!uniqueIds[heading_anchor]) {
                  uniqueIds[heading_anchor] = 0
                }
                uniqueIds[heading_anchor]++
                if (uniqueIds[heading_anchor] > 1) {
                  heading_anchor =
                    heading_anchor + '-' + uniqueIds[heading_anchor]
                }
                token.attrSet('id', heading_anchor)
                token.attrSet('class', 'js-anchor anchor-element')
              }
            }
          }
        })
      })
      // .use(() => {
      //   // Currently unused: Increase heading levels by 1
      //   markdown.core.ruler.push('increase_heading_level', state => {
      //     state.tokens.forEach(token => {
      //       if (['heading_open', 'heading_close'].includes(token.type)) {
      //         token.tag = token.tag.replace(
      //           /[0-9]+/,
      //           match => parseInt(match, 10) + 1
      //         )
      //       }
      //     })
      //   })
      // })
      .use(() => {
        // Add links to codepen and code blocks to example links
        // Inserts additional markup after the closing tag of the paragraph
        // containing the example link
        markdown.core.ruler.push('insert_example_links', state => {
          for (let idx = 0; idx < state.tokens.length; idx++) {
            const token = state.tokens[idx]

            if (!token.children) {
              continue
            }

            let exampleLink
            let examplePath
            let example
            let insertToken
            let exampleLinkClass
            const tokenTextContent = token.children
              .filter(child => child.type === 'text')
              .map(child => child.content)
              .join(' ')
            const hasLegacyMarker = /\blegacy\b/i.test(tokenTextContent)

            token.children.some((childToken, childIdx) => {
              exampleLink = examples.getLink(childToken)

              // Add example embedding (unless line contains "legacy" keyword)
              if (exampleLink) {
                if (hasLegacyMarker) {
                  return false
                }

                examplePath = path.isAbsolute(exampleLink)
                  ? path.join(rootDir, exampleLink)
                  : path.resolve(path.dirname(filePath), exampleLink)
                example = examples.getExample(examplePath, filePath)

                token.children.slice(childIdx).some(followingChildToken => {
                  if (followingChildToken.type === 'text') {
                    // Change link title and wrap with span
                    followingChildToken.type = 'html_inline'
                    followingChildToken.content = `<span class="example-link-text">${
                      example.code.details.title
                    }</span>${
                      example.code.preview
                        ? `<img src="/${path.relative(
                            path.join(rootDir, 'pages'),
                            example.code.preview
                          )}" alt="">`
                        : ''
                    }`
                  }

                  if (followingChildToken.type === 'link_close') {
                    return true
                  }

                  return false
                })

                // Add custom class to link
                exampleLinkClass = childToken.attrGet('class')

                childToken.attrSet(
                  'class',
                  `${
                    exampleLinkClass ? `${exampleLinkClass} ` : ''
                  }example-link`
                )

                return true
              }

              return false
            })

            // Create new token to be inserted
            if (example) {
              // Insert after closing paragraph tag to avoid invalid markup
              const insertTokenIdx =
                idx +
                state.tokens
                  .slice(idx)
                  .findIndex(item => item.type === 'paragraph_close') +
                1

              insertToken = new state.Token('html_inline', '', 0)
              insertToken.content = example.form

              state.tokens.splice(insertTokenIdx, 0, insertToken)
            }
          }
        })
      })
      .use(() => {
        // Extract title and lead from files, attach to `env` option
        markdown.core.ruler.push('extract_meta', state => {
          state.tokens.some((token, idx) => {
            if (token.type === 'heading_open') {
              let title = ''
              const level = parseInt(token.tag.match(/[0-9]+/)[0], 10)

              if (level === 1) {
                state.tokens[idx + 1].children.forEach(child => {
                  if (child.type === 'text') {
                    title += child.content
                  }
                })

                // Expose title
                state.env.title = title
              }
            }

            if (token.type === 'paragraph_open') {
              let lead = ''
              token.attrJoin('class', 'lead')
              state.tokens[idx + 1].children.forEach(child => {
                if (child.type === 'text') {
                  lead += child.content
                }
              })

              // Expose lead
              state.env.lead = lead

              // Stop iterating
              return true
            }

            return false
          })
        })
      })
      .use(() => {
        // Replace `[[_RECOMMENDED_PAGES_]]` placeholder with a marker
        // The cards are rendered later since the other pages are not known yet
        markdown.block.ruler.before(
          'paragraph',
          'recommended_pages',
          (state, startLine, endLine, silent) => {
            const line = state.src
              .slice(
                state.bMarks[startLine] + state.tShift[startLine],
                state.eMarks[startLine]
              )
              .trim()

            if (line !== '[[_RECOMMENDED_PAGES_]]') {
              return false
            }

            if (silent) {
              return true
            }

            const token = state.push('html_block', '', 0)

            token.content = `${RECOMMENDED_PAGES_MARKER}\n`
            token.map = [startLine, startLine + 1]
            state.line = startLine + 1

            return true
          }
        )
      })
      .use(plugins.toc, {
        level: 2,
        containerClass: 'toc',
        listType: 'ul',
        slugify
      })
  )
}
