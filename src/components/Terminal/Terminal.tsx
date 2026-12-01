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
