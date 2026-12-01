import React from 'react'
import styled from 'styled-components'

const Tag = styled.span`
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 14px;
    font-weight: 700;
    background: var(--green);
    border: 2px solid var(--ink);
    padding: 0 8px;
`

export default function ReadTime({ minutes, ...restProps }: any) {
    return (
        <Tag {...restProps}>
            {`${Math.ceil(minutes)} min read`}
        </Tag>
    )
}
