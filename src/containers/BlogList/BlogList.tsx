import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import map from 'lodash/map'
import { Link } from 'react-router-dom'
import { allBlogs, dateFormatter } from '../../util'
import { IBlog } from '../../util/util.types'
import ReadTime from '../../components/ReadTime'
import Markdown from '../../components/Markdown'

const Blog = styled.article`
    background: var(--white);
    border: var(--border);
    box-shadow: var(--shadow);
    padding: 20px 24px;
    transition: transform 0.1s, box-shadow 0.1s;

    &:hover {
        transform: translate(-2px, -2px);
        box-shadow: var(--shadow-lg);
    }

    .blog__title {
        font-size: 26px;
        line-height: 1.4;
        text-decoration: none;
        background: var(--yellow);
        padding: 0 6px;
        box-decoration-break: clone;
        -webkit-box-decoration-break: clone;
    }

    .blog__title:hover {
        background: var(--pink);
    }

    .blog__metadata {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
        font-size: 16px;
        margin: 12px 0;
    }

    .blog__date {
        font-family: var(--font-mono);
        font-weight: 700;
    }

    .blog__description {
        overflow-wrap: anywhere;
    }

    .blog__description pre {
        overflow-x: auto;
    }

    .blog__footer {
        display: flex;
        justify-content: flex-end;
    }

    .blog__link {
        display: inline-block;
        text-decoration: none;
        background: var(--blue);
        border: var(--border);
        box-shadow: var(--shadow-sm);
        padding: 2px 14px;
    }

    .blog__link:hover {
        background: var(--green);
    }
`

const BlogListWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 32px;
`

const BlogList = () => {
    const [blogs, setBlogs] = useState<IBlog[]>([])

    useEffect(() => {
        if (blogs.length === 0) {
            allBlogs().then(setBlogs)
        }
    }, [blogs, setBlogs])

    return (
        <BlogListWrapper>
            {map(blogs, blog => (
                <Blog key={blog.id}>
                    <Link to={`/blogs/${blog.id}`} className="blog__title">{blog.title}</Link>
                    <p className="blog__metadata">
                        <span className="blog__date">{dateFormatter(blog.date)}</span>
                        <ReadTime className="blog__readTime" minutes={blog.readTime} />
                    </p>
                    <div className="blog__description markdown-body">
                        <Markdown source={blog.sneakpeek} />
                    </div>
                    <div className="blog__footer">
                        <Link to={`/blogs/${blog.id}`} className="blog__link">
                            {'Continue reading >>'}
                        </Link>
                    </div>
                </Blog>
            ))}
        </BlogListWrapper>
    )
}

export default BlogList
