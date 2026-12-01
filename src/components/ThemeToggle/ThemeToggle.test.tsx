import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import ThemeToggle from './ThemeToggle'

beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
})

test('toggles the theme, applies it to <html> and remembers it', () => {
    const { getByRole } = render(<ThemeToggle />)

    // jsdom has no matchMedia, so it starts in light mode
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')

    fireEvent.click(getByRole('button', { name: /dark mode/i }))
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(window.localStorage.getItem('theme')).toBe('dark')

    fireEvent.click(getByRole('button', { name: /light mode/i }))
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(window.localStorage.getItem('theme')).toBe('light')
})

test('uses the saved theme on load', () => {
    window.localStorage.setItem('theme', 'dark')
    render(<ThemeToggle />)
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
})
