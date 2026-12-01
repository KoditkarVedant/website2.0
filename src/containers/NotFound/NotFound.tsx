import React from 'react'
import { Link } from 'react-router-dom'
import { Prompt, Output, Cursor } from '../../components/Terminal'

const NotFound = () => {
    const path = window.location.pathname

    return (
        <div>
            <Prompt>{`cd ${path}`}</Prompt>
            <Output>
                <p style={{ color: 'var(--danger)' }}>
                    {`bash: cd: ${path}: 404 No such file or directory`}
                </p>
                <p>
                    {'Try '}
                    <Link to="/">{'~'}</Link>
                    {' or '}
                    <Link to="/blogs">{'./blogs'}</Link>
                    {'.'}
                </p>
            </Output>
            <Prompt><Cursor /></Prompt>
        </div>
    )
}

export default NotFound
