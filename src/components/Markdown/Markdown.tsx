import React from 'react'
import styled from 'styled-components'
import ReactMarkdown from 'react-markdown'

const MarkdownWrapper = styled.div`
    width: 100%;
    max-width: 72ch;
    line-height: 1.85;
    font-size: 16px;
    overflow-wrap: anywhere;

    p {
        margin: 1.1em 0;
    }

    h2, h3, h4 {
        margin: 2em 0 0.6em;
        color: var(--accent-2);
    }

    h2::before { content: '## '; color: var(--dim); }
    h3::before { content: '### '; color: var(--dim); }
    h4::before { content: '#### '; color: var(--dim); }

    h2 { font-size: 20px; }
    h3 { font-size: 17px; }
    h4 { font-size: 16px; }

    pre {
        padding: 16px;
        overflow-x: auto;
        margin: 24px 0;
        border: 1px solid var(--rule);
        border-radius: 4px;
        font-size: 14px;
        line-height: 1.6;
    }

    blockquote {
        margin: 24px 0;
        padding: 0 16px;
        border-left: 3px solid var(--accent);
        color: var(--dim);
    }

    blockquote p {
        margin: 12px 0;
    }

    table {
        border-collapse: collapse;
        display: block;
        overflow-x: auto;
        font-size: 14px;
    }

    td, th {
        border: 1px solid var(--rule);
        padding: 8px 12px;
        text-align: left;
    }

    th {
        color: var(--accent-2);
    }

    code:not([class*="language-"]) {
        padding: 1px 6px;
        font-size: 0.9em;
        background: var(--surface);
        border: 1px solid var(--rule);
        border-radius: 3px;
        color: var(--accent-2);
    }

    ul, ol {
        padding-left: 1.6em;
    }

    img {
        max-width: 100%;
        border: 1px solid var(--rule);
        border-radius: 4px;
    }
`

export default function Markdown(props: ReactMarkdown.ReactMarkdownProps) {
    return (
        <MarkdownWrapper>
            <ReactMarkdown {...props} />
        </MarkdownWrapper>
    )
}
