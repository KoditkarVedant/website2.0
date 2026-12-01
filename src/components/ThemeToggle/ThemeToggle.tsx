import React, { useEffect, useState } from 'react'
import styled from 'styled-components'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

const readInitialTheme = (): Theme => {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (saved === 'light' || saved === 'dark') {
            return saved
        }
    } catch (e) {
        // storage can be unavailable (private mode); fall through to system
    }

    const prefersDark =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
    return prefersDark ? 'dark' : 'light'
}

const Button = styled.button`
    font: inherit;
    font-size: 18px;
    color: inherit;
    cursor: pointer;
    padding: 6px 12px;
    background: var(--white);
    border: var(--border);
    box-shadow: var(--shadow-sm);
    transition: transform 0.1s, box-shadow 0.1s, background-color 0.1s;

    &:hover {
        background: var(--yellow);
        transform: translate(2px, 2px);
        box-shadow: 1px 1px 0 var(--ink);
    }
`

export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(readInitialTheme)

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    const toggle = () => {
        const next: Theme = theme === 'dark' ? 'light' : 'dark'
        setTheme(next)
        try {
            window.localStorage.setItem(STORAGE_KEY, next)
        } catch (e) {
            // ignore: the choice just won't persist
        }
    }

    const isDark = theme === 'dark'

    return (
        <Button
            type="button"
            onClick={toggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {isDark ? '☀️' : '🌙'}
        </Button>
    )
}
