import React from 'react'
import styled from 'styled-components'

const PromptLine = styled.p`
    margin: 0 0 4px;
    color: var(--text);

    .prompt__sign {
        color: var(--accent);
        font-weight: 700;
        margin-right: 8px;
        user-select: none;
    }

    .prompt__cmd {
        color: var(--text);
    }
`

/** A shell prompt followed by a command, e.g. `$ ls -l blogs/`. */
export const Prompt = ({ children }: { children: React.ReactNode }) => (
    <PromptLine>
        <span className="prompt__sign">{'$'}</span>
        <span className="prompt__cmd">{children}</span>
    </PromptLine>
)

/** Output of a command: indented from the prompt and slightly dimmer. */
export const Output = styled.div`
    margin: 0 0 24px;
    padding-left: 18px;
    color: var(--text);
    overflow-wrap: anywhere;

    p {
        margin: 0 0 8px;
    }
`

const Block = styled.span`
    display: inline-block;
    width: 0.6em;
    height: 1.1em;
    vertical-align: text-bottom;
    background: var(--accent);
    animation: blink 1.1s steps(1) infinite;

    @keyframes blink {
        0%, 49% { opacity: 1; }
        50%, 100% { opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`

/** Blinking block cursor. Steady when the visitor prefers reduced motion. */
export const Cursor = () => <Block aria-hidden="true" />
