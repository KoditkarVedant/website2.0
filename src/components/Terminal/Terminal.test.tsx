import React from 'react'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { PathBar } from './Terminal'

const renderBar = (path: string) =>
    render(
        <MemoryRouter>
            <PathBar path={path} />
        </MemoryRouter>
    )

test('every breadcrumb segment except the last is a working link', () => {
    const { getByText, queryByRole } = renderBar('/blogs/my-post')

    expect(getByText('~').closest('a')).toHaveAttribute('href', '/')
    expect(getByText('blogs').closest('a')).toHaveAttribute('href', '/blogs')

    // the current page is plain text, not a link
    expect(getByText('my-post').closest('a')).toBeNull()
    expect(getByText('my-post')).toHaveAttribute('aria-current', 'page')
    expect(queryByRole('link', { name: 'my-post' })).toBeNull()
})

test('on the blogs list only the home segment links', () => {
    const { getByText } = renderBar('/blogs')

    expect(getByText('~').closest('a')).toHaveAttribute('href', '/')
    expect(getByText('blogs').closest('a')).toBeNull()
    expect(getByText('blogs')).toHaveAttribute('aria-current', 'page')
})
