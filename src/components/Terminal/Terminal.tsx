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

/** A shell prompt followed by a command, e.g. `$ whoami`. */
export const Prompt = ({ children }: { children: React.ReactNode }) => (
    <PromptLine>
        <span className="prompt__sign">{'$'}</span>
        <span className="prompt__cmd">{children}</span>
    </PromptLine>
)

/** Output of a command: indented from the prompt. */
export const Output = styled.div`
    margin: 0 0 24px;
    padding-left: 18px;
    color: var(--text);
    overflow-wrap: anywhere;

    p {
        margin: 0 0 8px;
    }
`

const Bar = styled.div`
    margin: 0 0 24px;
    font-size: 14px;
    color: var(--dim);
    overflow-wrap: anywhere;

    .bar__tilde {
        color: var(--link);
    }
`

/** Slim title bar that names where you are, like a terminal tab title. */
export const PathBar = ({ path }: { path: string }) => (
    <Bar aria-label={`Location: ${path}`}>
        <span className="bar__tilde">{'~'}</span>
        {path}
    </Bar>
)

const SectionLabel = styled.h2`
    margin: 40px 0 12px;
    font-size: 14px;
    font-weight: 500;
    color: var(--dim);

    &::before {
        content: '// ';
    }
`

/** Small dim section heading, written like a code comment. */
export const Label = ({ children }: { children: React.ReactNode }) => (
    <SectionLabel>{children}</SectionLabel>
)

const WindowFrame = styled.div`
    border: 1px solid var(--rule);
    border-radius: var(--radius);
    background: var(--surface);
    overflow: hidden;

    .window__bar {
        position: relative;
        display: flex;
        align-items: center;
        padding: 10px 14px;
        border-bottom: 1px solid var(--rule);
    }

    .window__dots {
        display: flex;
        gap: 7px;
    }

    .window__dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
    }

    .window__title {
        position: absolute;
        left: 0;
        right: 0;
        text-align: center;
        font-size: 13px;
        color: var(--dim);
        pointer-events: none;
    }

    .window__body {
        padding: 20px 24px 24px;
    }
`

/** A stylised terminal window: title bar with dots, then the content. */
export const Window = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <WindowFrame>
        <div className="window__bar">
            <div className="window__dots" aria-hidden="true">
                <span className="window__dot" style={{ background: 'var(--danger)' }} />
                <span className="window__dot" style={{ background: 'var(--accent-2)' }} />
                <span className="window__dot" style={{ background: 'var(--accent)' }} />
            </div>
            <div className="window__title">{title}</div>
        </div>
        <div className="window__body">{children}</div>
    </WindowFrame>
)
