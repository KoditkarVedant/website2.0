import React from 'react'

/** Loading indicator: a plain status line. */
const Spiner = () => (
    <span role="status" style={{ color: 'var(--dim)' }}>
        {'loading...'}
    </span>
)

export default Spiner
