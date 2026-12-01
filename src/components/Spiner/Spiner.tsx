import styled from 'styled-components'

const Spiner = styled.div`
    width: 64px;
    height: 64px;
    background: var(--yellow);
    border: var(--border);
    box-shadow: var(--shadow-sm);
    animation: spin 1s steps(8) infinite;

    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`

export default Spiner
