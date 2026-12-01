import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import map from 'lodash/map'
import { Link } from 'react-router-dom'
import SocialLinks from './SocialLinks'
import { Prompt, Label, Window } from '../../components/Terminal'
import { allBlogs } from '../../util'
import { IBlog } from '../../util/util.types'

const HomeWrapper = styled.div`
    .name {
        margin: 8px 0 8px;
        font-size: 32px;
        color: var(--accent);
    }

    .tagline {
        margin: 0;
    }

    p {
        margin: 0 0 8px;
    }

    .recent {
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .recent li {
        margin-bottom: 4px;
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
            <Window title="vedant — zsh">
                <Prompt>{'whoami'}</Prompt>
                <h1 className="name">{'Vedant Koditkar'}</h1>
                <p className="tagline">{"Hi there 👋 I'm a full stack .Net developer from Pune IN."}</p>
            </Window>

            <Label>{'about'}</Label>
            <p>
                {"I write blogs regarding the things that I've learned while working at my job. You can read them "}
                <Link to="/blogs">{'here'}</Link>
                {'.'}
            </p>
            <p>{'You can ask me about .Net Core, DevOps, C#, Docker, ReactJS and Cricket (Sport).'}</p>
            <p>{'⚡ Fun Fact: I can code'}</p>

            <Label>{'recent posts'}</Label>
            <ul className="recent">
                {map(blogs.slice(0, 3), blog => (
                    <li key={blog.id}>
                        <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
                    </li>
                ))}
            </ul>

            <SocialLinks />
        </HomeWrapper>
    )
}

export default Home
