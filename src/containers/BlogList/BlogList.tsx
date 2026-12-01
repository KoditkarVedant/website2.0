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
        margin-bottom: 16px;
    }

    /* columns: permissions, date, read time, title */
    .row {
        display: grid;
        grid-template-columns: 11ch 13ch 12ch 1fr;
        gap: 0 20px;
    }

    .perms {
        color: var(--dim);
    }

    .date {
        color: var(--accent-2);
    }

    .size {
        color: var(--dim);
    }

    .blog__title {
        font-weight: 700;
    }

    .blog__description {
        margin: 2px 0 0;
        padding-left: 2ch;
        color: var(--dim);
    }

    .blog__description::before {
        content: '# ';
    }

    @media only screen and (max-width: 720px) {
        .row {
            grid-template-columns: auto 1fr;
        }

        .perms {
            display: none;
        }

        .blog__title {
            grid-column: 1 / -1;
        }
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
            <Prompt>{'ls -lt blogs/'}</Prompt>
            <Output>
                <p style={{ color: 'var(--dim)' }}>{`total ${blogs.length}`}</p>
                <Listing>
                    {map(blogs, blog => (
                        <li key={blog.id}>
                            <div className="row">
                                <span className="perms">{'-rw-r--r--'}</span>
                                <span className="date">{dateFormatter(blog.date)}</span>
                                <ReadTime className="size" minutes={blog.readTime} />
                                <Link to={`/blogs/${blog.id}`} className="blog__title">{blog.title}</Link>
                            </div>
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
