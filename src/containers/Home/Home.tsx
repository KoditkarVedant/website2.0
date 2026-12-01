import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import map from 'lodash/map'
import { Link } from 'react-router-dom'
import SocialLinks from './SocialLinks'
import { Prompt, Output, Cursor } from '../../components/Terminal'
import { allBlogs } from '../../util'
import { IBlog } from '../../util/util.types'

const HomeWrapper = styled.div`
    .name {
        margin: 0 0 8px;
        font-size: 32px;
        color: var(--accent);
    }

    .recent {
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .recent li::before {
        content: '- ';
        color: var(--dim);
    }

    @media only screen and (min-width: 768px) {
        .name { font-size: 44px; }
    }
`

const Home = () => {
    const [blogs, setBlogs] = useState<IBlog[]>([])

    useEffect(() => {
        let cancelled = false
        // the recent-posts list is a nicety: if loading fails, just show none
        allBlogs()
            .then(result => !cancelled && setBlogs(result))
            .catch(() => undefined)
        return () => {
            cancelled = true
        }
    }, [])

    return (
        <HomeWrapper>
            <Prompt>{'whoami'}</Prompt>
            <Output>
                <h1 className="name">{'Vedant Koditkar'}</h1>
                <p>{"Hi there 👋 I'm a full stack .Net developer from Pune IN."}</p>
            </Output>

            <Prompt>{'cat about.txt'}</Prompt>
            <Output>
                <p>
                    {"I write blogs regarding the things that I've learned while working at my job. You can read them "}
                    <Link to="/blogs">{'here'}</Link>
                    {'.'}
                </p>
                <p>{'You can ask me about .Net Core, DevOps, C#, Docker, ReactJS and Cricket (Sport).'}</p>
                <p>{'⚡ Fun Fact: I can code'}</p>
            </Output>

            <Prompt>{'ls -t blogs/ | head -3'}</Prompt>
            <Output>
                <ul className="recent">
                    {map(blogs.slice(0, 3), blog => (
                        <li key={blog.id}>
                            <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
                        </li>
                    ))}
                </ul>
            </Output>

            <SocialLinks />

            <Prompt><Cursor /></Prompt>
        </HomeWrapper>
    )
}

export default Home
