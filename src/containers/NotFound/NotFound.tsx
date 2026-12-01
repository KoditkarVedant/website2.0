import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const NotFoundWrapper = styled.div`
    background: var(--pink);
    border: var(--border);
    box-shadow: var(--shadow);
    padding: 24px;

    h1 {
        margin: 0 0 8px;
        font-size: 40px;
    }

    p {
        margin: 0;
    }
`

const NotFound = () => {
    return (
        <NotFoundWrapper>
            <h1>{'404 - Page not found'}</h1>
            <p>
                {"There's nothing at this address. Head back "}
                <Link to="/">{'home'}</Link>
                {' or browse the '}
                <Link to="/blogs">{'blogs'}</Link>
                {'.'}
            </p>
        </NotFoundWrapper>
    )
}

export default NotFound
