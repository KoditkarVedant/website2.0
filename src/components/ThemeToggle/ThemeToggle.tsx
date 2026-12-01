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
        // storage can be unavailable (private mode); use the default
    }

    // the terminal look is dark by default
    return 'dark'
}

const Button = styled.button`
    font: inherit;
    font-size: 15px;
    color: var(--dim);
    cursor: pointer;
    padding: 0;
    background: none;
    border: none;

    &:hover {
        color: var(--accent);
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
            {isDark ? '[light]' : '[dark]'}
        </Button>
    )
}
