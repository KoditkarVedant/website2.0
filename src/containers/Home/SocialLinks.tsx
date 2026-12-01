import React from 'react'
import styled from 'styled-components'
import { Prompt, Output } from '../../components/Terminal'

const Links = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;

    li {
        display: flex;
        gap: 16px;
    }

    .key {
        color: var(--dim);
        min-width: 10ch;
    }
`

export default function SocialLinks() {
    return (
        <>
            <Prompt>{'cat links.txt'}</Prompt>
            <Output>
                <Links>
                    <li>
                        <span className="key">{'github'}</span>
                        <a href="https://github.com/KoditkarVedant" target="_blank" rel="noopener noreferrer">{'github.com/KoditkarVedant'}</a>
                    </li>
                    <li>
                        <span className="key">{'twitter'}</span>
                        <a href="https://twitter.com/vedantkoditkar" target="_blank" rel="noopener noreferrer">{'twitter.com/vedantkoditkar'}</a>
                    </li>
                    <li>
                        <span className="key">{'linkedin'}</span>
                        <a href="https://www.linkedin.com/in/vedantkoditkar" target="_blank" rel="noopener noreferrer">{'linkedin.com/in/vedantkoditkar'}</a>
                    </li>
                </Links>
            </Output>
        </>
    )
}
