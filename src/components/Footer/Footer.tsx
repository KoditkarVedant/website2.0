import React from 'react'
import styled from 'styled-components'

const FooterWrapper = styled.footer`
    max-width: 960px;
    margin: 0 auto 32px;
    padding: 0 12px;

    & > div {
        text-align: center;
        font-weight: 700;
        background: var(--blue);
        border: var(--border);
        box-shadow: var(--shadow);
        padding: 12px;
    }
`

const Footer = () => {
    return (
        <FooterWrapper>
            <div>{"Made with 💖 by Vedant"}</div>
        </FooterWrapper>
    )
}

export default Footer
