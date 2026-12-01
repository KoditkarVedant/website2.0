import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import styled from 'styled-components'
import ThemeToggle from '../ThemeToggle'

const HeaderWrapper = styled.header`
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: center;
    justify-content: space-between;
    max-width: 960px;
    margin: 0 auto;
    padding: 24px 16px 0;

    .App-header-name {
        font-size: 22px;
        font-weight: 700;
        text-decoration: none;
        background: var(--yellow);
        border: var(--border);
        box-shadow: var(--shadow-sm);
        padding: 4px 14px;
        transform: rotate(-2deg);
    }

    .App-header-nav {
        list-style: none;
        display: flex;
        gap: 12px;
        margin: 0;
        padding: 0;
    }

    .App-header-nav a {
        display: block;
        padding: 6px 16px;
        font-size: 18px;
        text-decoration: none;
        background: var(--white);
        border: var(--border);
        box-shadow: var(--shadow-sm);
        transition: transform 0.1s, box-shadow 0.1s, background-color 0.1s;
    }

    .App-header-nav a:hover,
    .App-header-nav a.active {
        background: var(--pink);
    }

    .App-header-nav a:hover {
        transform: translate(2px, 2px);
        box-shadow: 1px 1px 0 var(--ink);
    }
`

const Header = () => {
    return (
        <HeaderWrapper>
            <Link to="/" className="App-header-name">
                {'Victorious V'}
            </Link>
            <ul className="App-header-nav">
                <li>
                    <NavLink to="/blogs">
                        {'Blogs'}
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/" exact>
                        {'About'}
                    </NavLink>
                </li>
                <li>
                    <ThemeToggle />
                </li>
            </ul>
        </HeaderWrapper>
    )
}

export default Header
