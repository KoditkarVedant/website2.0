import React from 'react'
import { Cursor } from '../Terminal'

/** Loading indicator: a status line with a blinking cursor. */
const Spiner = () => (
    <span role="status" style={{ color: 'var(--dim)' }}>
        {'loading... '}
        <Cursor />
    </span>
)

export default Spiner
