import { IBlog } from './util.types'
import format from 'date-fns/format'
import size from 'lodash/size'
import words from 'lodash/words'

const FRONT_MATTER_DELIMITER = /^---\s*$/
const SNEAKPEEK_LINES = 6
const WORDS_PER_MINUTE = 200

interface IParsedMarkdown {
    metadata: { [key: string]: string }
    body: string
}

/**
 * Splits a markdown file into its `---` delimited front matter and the body.
 * Handles CRLF line endings and values that contain ": " (only the first
 * colon separates key from value). Files without front matter are treated
 * as all body.
 */
export const parseMarkdown = (raw: string): IParsedMarkdown => {
    const lines = raw.split(/\r?\n/)
    const metadata: { [key: string]: string } = {}

    if (!FRONT_MATTER_DELIMITER.test(lines[0] || '')) {
        return { metadata, body: lines.join('\n') }
    }

    const end = lines.findIndex((line, i) => i > 0 && FRONT_MATTER_DELIMITER.test(line))
    if (end === -1) {
        return { metadata, body: lines.join('\n') }
    }

    for (const line of lines.slice(1, end)) {
        const separator = line.indexOf(':')
        if (separator === -1) {
            continue
        }
        const key = line.slice(0, separator).trim()
        const value = line.slice(separator + 1).trim()
        if (key) {
            metadata[key] = value
        }
    }

    return { metadata, body: lines.slice(end + 1).join('\n') }
}

const MORE_MARKER = '<!-- more -->'

/**
 * Builds the preview shown on the blog list. An explicit `<!-- more -->`
 * marker wins; otherwise the first few lines are used. A preview is never
 * cut inside a fenced code block, which would leave it unterminated.
 */
export const makeSneakpeek = (body: string): string => {
    const markerAt = body.indexOf(MORE_MARKER)
    if (markerAt !== -1) {
        return body.slice(0, markerAt).trim()
    }

    const lines = body.split('\n').slice(0, SNEAKPEEK_LINES)
    const fences = lines.reduce((acc: number[], line, i) => (/^\s*```/.test(line) ? acc.concat(i) : acc), [])

    // an odd number of fences means the last one is still open
    if (fences.length % 2 === 1) {
        return lines.slice(0, fences[fences.length - 1]).join('\n').trim()
    }

    return lines.join('\n').trim()
}

const calculateReadTime = (str: string): number => size(words(str, /\w+/g)) / WORDS_PER_MINUTE

const toBlog = (raw: string): IBlog => {
    const { metadata, body } = parseMarkdown(raw)

    return {
        ...metadata,
        sneakpeek: makeSneakpeek(body),
        data: body,
        readTime: calculateReadTime(body)
    } as IBlog
}

const byDateDescending = (a: IBlog, b: IBlog) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()

export const allBlogs = async (): Promise<IBlog[]> => {
    // webpack-only API, so resolved lazily to keep this module importable in jest
    const context = require.context('../blogs/', true, /.+\.md$/)

    return context
        .keys()
        .map(key => toBlog(context(key).default))
        .sort(byDateDescending)
}

/** Resolves to the blog, or `undefined` when no blog exists for the id. */
export const getBlog = async (id: string): Promise<IBlog | undefined> => {
    try {
        const { default: data } = await import(`../blogs/${id}/index.md`)
        return toBlog(data)
    } catch (e) {
        return undefined
    }
}

export const dateFormatter = (date: string) => {
    const parsed = new Date(date)
    return isNaN(parsed.getTime()) ? '' : format(parsed, 'MMM dd, yyyy')
}
