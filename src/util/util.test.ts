import { parseMarkdown, dateFormatter } from './index'

describe('parseMarkdown', () => {
    it('parses front matter and body', () => {
        const { metadata, body } = parseMarkdown('---\nid: a\ntitle: Hello\n---\nBody text')
        expect(metadata).toEqual({ id: 'a', title: 'Hello' })
        expect(body).toBe('Body text')
    })

    it('keeps values containing ": " intact', () => {
        const { metadata } = parseMarkdown('---\ntitle: Docker: a primer\n---\nx')
        expect(metadata.title).toBe('Docker: a primer')
    })

    it('handles CRLF line endings', () => {
        const { metadata, body } = parseMarkdown('---\r\nid: a\r\ndate: 2020-05-25T23:46:37.121Z\r\n---\r\nLine')
        expect(metadata).toEqual({ id: 'a', date: '2020-05-25T23:46:37.121Z' })
        expect(body).toBe('Line')
    })

    it('treats a file without front matter as body only', () => {
        const { metadata, body } = parseMarkdown('# Just markdown')
        expect(metadata).toEqual({})
        expect(body).toBe('# Just markdown')
    })
})

describe('dateFormatter', () => {
    it('returns an empty string for invalid dates', () => {
        expect(dateFormatter('not a date')).toBe('')
    })
})
