import React from 'react'
import twitter from './twitter.svg'
import github from './github.svg'
import linkedin from './linkedin.svg'
import styled from 'styled-components'

const SocialLinksWrapper = styled.div`
    .description {
        display: inline-block;
        margin: 0 0 16px;
        font-size: 24px;
        font-weight: 700;
        background: var(--pink);
        border: var(--border);
        box-shadow: var(--shadow-sm);
        padding: 0 14px;
        transform: rotate(-1deg);
    }

    .social-accounts {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
    }

    .social-accounts a {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 16px;
        text-decoration: none;
        background: var(--white);
        border: var(--border);
        box-shadow: var(--shadow);
        transition: transform 0.1s, box-shadow 0.1s;
    }

    .social-accounts a:hover {
        background: var(--yellow);
        transform: translate(3px, 3px);
        box-shadow: 2px 2px 0 var(--ink);
    }

    .social-accounts img {
        height: 32px;
        width: 32px;
    }

    @media (prefers-color-scheme: dark) {
        .social-accounts img {
            background: #fffcf6;
            border-radius: 6px;
            padding: 3px;
        }
    }
`

export default function SocialLinks() {
    return (
        <SocialLinksWrapper>
            <p className="description">{"Let's connect"}</p>
            <div className="social-accounts">
                <a href="https://github.com/KoditkarVedant" target="_blank" rel="noopener noreferrer">
                    <img src={github} alt="" />
                    {'GitHub'}
                </a>
                <a href="https://twitter.com/vedantkoditkar" target="_blank" rel="noopener noreferrer">
                    <img src={twitter} alt="" />
                    {'Twitter'}
                </a>
                <a href="https://www.linkedin.com/in/vedantkoditkar" target="_blank" rel="noopener noreferrer">
                    <img src={linkedin} alt="" />
                    {'LinkedIn'}
                </a>
            </div>
        </SocialLinksWrapper>
    )
}
