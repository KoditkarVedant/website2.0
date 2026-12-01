import React from 'react'
import styled from 'styled-components'
import { Prompt, Cursor } from '../Terminal'

const FooterWrapper = styled.footer`
    max-width: 860px;
    margin: 0 auto;
    padding: 16px 20px 48px;
    border-top: 1px solid var(--rule);
    font-size: 14px;
    color: var(--dim);

    p {
        margin: 0;
    }
`

const Footer = () => {
    return (
        <FooterWrapper>
            <Prompt>{'echo "Made with 💖 by Vedant"'}</Prompt>
            <p>{'Made with 💖 by Vedant'} <Cursor /></p>
        </FooterWrapper>
    )
}

export default Footer
