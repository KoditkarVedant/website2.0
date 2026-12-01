import React from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'
import SocialLinks from './SocialLinks'

const HomeWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 32px;

    .hero {
        margin: 0;
        background: var(--yellow);
        border: var(--border);
        box-shadow: var(--shadow-lg);
        padding: 24px;
        font-size: 28px;
    }

    .author {
        display: block;
        margin-top: 8px;
        font-size: 40px;
        line-height: 1;
        word-break: break-word;
    }

    .intro {
        display: grid;
        grid-template-columns: 1fr;
        gap: 24px;
    }

    .card {
        border: var(--border);
        box-shadow: var(--shadow);
        padding: 16px 20px;
        background: var(--white);
    }

    .card p {
        margin: 0;
    }

    .card--pink { background: var(--pink); }
    .card--blue { background: var(--blue); }
    .card--green { background: var(--green); }

    @media only screen and (min-width: 600px) {
        .hero { font-size: 36px; }
        .author { font-size: 56px; }
    }

    @media only screen and (min-width: 768px) {
        .hero { padding: 40px; font-size: 40px; }
        .author { font-size: 72px; }
        .intro { grid-template-columns: repeat(2, 1fr); }
    }
`

const Home = () => {
    return (
        <HomeWrapper>
            <h1 className="hero">
                {"Hi there 👋, I'm "}
                <span className="author">
                    {"VEDANT KODITKAR"}
                </span>
            </h1>
            <div className="intro">
                <div className="card card--pink">
                    <p>{"I'm a full stack .Net developer from Pune IN."}</p>
                </div>
                <div className="card card--blue">
                    <p>
                        {"I write blogs regarding the things that I've learned while working at my job. You can access them "}
                        <Link to={"/blogs"}>{"here"}</Link>
                        {"."}
                    </p>
                </div>
                <div className="card">
                    <p>{"You can ask me about .Net Core, DevOps, C#, Docker, ReactJS and Cricket (Sport)."}</p>
                </div>
                <div className="card card--green">
                    <p>{"⚡ Fun Fact: I can code"}</p>
                </div>
            </div>
            <SocialLinks />
        </HomeWrapper>
    )
}

export default Home
