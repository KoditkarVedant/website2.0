import React from 'react'
import styled from 'styled-components'
import ReactMarkdown from 'react-markdown'

const MarkdownWrapper = styled.div`
    width: 100%;
    margin: auto;
    line-height: 1.7;
    font-size: 18px;
    overflow-wrap: anywhere;

    h2, h3, h4 {
        margin-top: 1.6em;
    }

    h2 {
        display: inline-block;
        background: var(--yellow);
        border: var(--border);
        box-shadow: var(--shadow-sm);
        padding: 0 12px;
    }

    pre {
        border: var(--border);
        box-shadow: var(--shadow);
        padding: 16px;
        overflow-x: auto;
        margin: 24px 0;
    }

    blockquote {
        margin: 24px 0;
        padding: 12px 20px;
        background: var(--blue);
        border: var(--border);
        box-shadow: var(--shadow-sm);
    }

    blockquote p {
        margin: 0;
    }

    table {
        border-collapse: collapse;
        display: block;
        overflow-x: auto;
    }

    td, th {
        border: 2px solid var(--ink);
        padding: 8px 12px;
    }

    th {
        text-align: left;
        background: var(--yellow);
    }

    tr:hover td {
        background: var(--paper);
    }

    code:not([class*="language-"]) {
        padding: 1px 6px;
        font-size: 0.9em;
        background: var(--yellow);
        border: 2px solid var(--ink);
    }

    img {
        max-width: 100%;
        border: var(--border);
        box-shadow: var(--shadow);
    }
`

export default function Markdown(props: ReactMarkdown.ReactMarkdownProps) {
    return (
        <MarkdownWrapper>
            <ReactMarkdown {...props} />
        </MarkdownWrapper>
    )
}
