import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import styled from 'styled-components'
import ThemeToggle from '../ThemeToggle'

const HeaderWrapper = styled.header`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 24px;
    max-width: 860px;
    margin: 0 auto;
    padding: 24px 20px 12px;
    border-bottom: 1px solid var(--rule);
    font-size: 15px;

    .App-header-name {
        color: var(--text);
        font-weight: 700;
        text-decoration: none;
    }

    .App-header-name:hover {
        text-decoration: none;
    }

    .user { color: var(--accent); }
    .colon { color: var(--dim); }
    .path { color: var(--link); }
    .dollar { color: var(--dim); margin-left: 4px; }

    .App-header-nav {
        list-style: none;
        display: flex;
        align-items: center;
        gap: 20px;
        margin: 0;
        padding: 0;
    }

    .App-header-nav a {
        color: var(--dim);
        text-decoration: none;
    }

    .App-header-nav a:hover,
    .App-header-nav a.active {
        color: var(--accent);
        text-decoration: none;
    }
`

const Header = () => {
    return (
        <HeaderWrapper>
            <Link to="/" className="App-header-name">
                <span className="user">{'vedant@victorious-v'}</span>
                <span className="colon">{':'}</span>
                <span className="path">{'~'}</span>
                <span className="dollar">{'$'}</span>
            </Link>
            <ul className="App-header-nav">
                <li>
                    <NavLink to="/blogs">
                        {'./blogs'}
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/" exact>
                        {'./about'}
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
