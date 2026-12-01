import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import map from 'lodash/map'
import { Link } from 'react-router-dom'
import { allBlogs, dateFormatter } from '../../util'
import { IBlog } from '../../util/util.types'
import ReadTime from '../../components/ReadTime'
import { Prompt, Output, Cursor } from '../../components/Terminal'

const Listing = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;

    li {
        margin-bottom: 28px;
    }

    .blog__title {
        font-size: 20px;
        font-weight: 700;
        line-height: 1.4;
    }

    .blog__metadata {
        display: flex;
        flex-wrap: wrap;
        gap: 0 12px;
        margin: 2px 0 6px;
        font-size: 14px;
        color: var(--dim);
    }

    .blog__date {
        color: var(--accent-2);
    }

    .blog__description {
        margin: 0;
        color: var(--text);
        opacity: 0.85;
    }

    .blog__description::first-letter {
        text-transform: uppercase;
    }
`

const BlogList = () => {
    const [blogs, setBlogs] = useState<IBlog[]>([])

    useEffect(() => {
        if (blogs.length === 0) {
            allBlogs().then(setBlogs)
        }
    }, [blogs, setBlogs])

    return (
        <div>
            <Prompt>{'ls blogs/'}</Prompt>
            <Output>
                <p style={{ color: 'var(--dim)' }}>{`${blogs.length} posts, newest first`}</p>
                <Listing>
                    {map(blogs, blog => (
                        <li key={blog.id}>
                            <Link to={`/blogs/${blog.id}`} className="blog__title">{blog.title}</Link>
                            <p className="blog__metadata">
                                <span className="blog__date">{dateFormatter(blog.date)}</span>
                                <span aria-hidden="true">{'·'}</span>
                                <ReadTime className="blog__readTime" minutes={blog.readTime} />
                            </p>
                            {blog.description && (
                                <p className="blog__description">{blog.description}</p>
                            )}
                        </li>
                    ))}
                </Listing>
            </Output>
            <Prompt><Cursor /></Prompt>
        </div>
    )
}

export default BlogList
