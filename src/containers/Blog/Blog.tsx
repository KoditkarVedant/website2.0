import React, { useEffect, useState } from 'react'
import { getBlog, dateFormatter } from '../../util'
import { IBlog } from '../../util/util.types'
import { Link, useParams } from 'react-router-dom'
import Prism from 'prismjs'
import Markdown from '../../components/Markdown'
import styled from 'styled-components'
import ReadTime from '../../components/ReadTime'
import AsyncImage from '../../components/AsyncImage'
import Spiner from '../../components/Spiner'
import { Prompt, Output, Cursor } from '../../components/Terminal'
import startsWith from 'lodash/startsWith'
import toLower from 'lodash/toLower'

const BlogWrapper = styled.article`
    max-width: 72ch;

    h1 {
        margin: 0;
        font-size: 28px;
        color: var(--accent);
    }

    h1::before {
        content: '# ';
        color: var(--dim);
    }

    .blog__metadata {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
        margin: 8px 0 32px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--rule);
        font-size: 14px;
        color: var(--dim);
    }

    .blog__date {
        color: var(--accent-2);
    }

    @media only screen and (min-width: 768px) {
        h1 {
            font-size: 36px;
        }
    }
`

const Blog = () => {
    const [blog, setBlog] = useState<IBlog | undefined>()
    const [status, setStatus] = useState<'loading' | 'ready' | 'notFound'>('loading')
    const { id } = useParams();

    useEffect(() => {
        let cancelled = false
        setStatus('loading')
        setBlog(undefined)

        getBlog(id).then(result => {
            if (cancelled) {
                return
            }
            setBlog(result)
            setStatus(result ? 'ready' : 'notFound')
        })

        return () => {
            cancelled = true
        }
    }, [id])

    useEffect(() => {
        Prism.highlightAll()
    })

    if (status === 'notFound') {
        return (
            <div>
                <Prompt>{`cat blogs/${id}/index.md`}</Prompt>
                <Output>
                    <p style={{ color: 'var(--danger)' }}>
                        {`cat: blogs/${id}/index.md: No such file or directory`}
                    </p>
                    <p>
                        {'Try the '}
                        <Link to="/blogs">{'list of all blogs'}</Link>
                        {'.'}
                    </p>
                </Output>
            </div>
        )
    }

    if (blog == null) {
        return (
            <div>
                <Prompt>{`cat blogs/${id}/index.md`}</Prompt>
                <Output>
                    <Spiner />
                </Output>
            </div>
        )
    }

    const imageRenderer = ({ src, alt, ...rest }: any) => {
        const isExternalImage = startsWith(toLower(src), 'http')
        const imageSrc = isExternalImage ? src : require(`../../blogs/${id}/${src}`) // this sucks

        return (
            <AsyncImage src={imageSrc} alt={alt} />
        )
    }

    return (
        <div>
            <Prompt>{`cat blogs/${id}/index.md`}</Prompt>
            <BlogWrapper>
                <h1>{blog.title}</h1>
                <p className="blog__metadata">
                    <span className="blog__date">{dateFormatter(blog.date)}</span>
                    <ReadTime className="blog__readTime" minutes={blog.readTime} />
                </p>
                <Markdown source={blog.data} className="markdown-body" renderers={{ image: imageRenderer }} />
            </BlogWrapper>
            <Prompt><Cursor /></Prompt>
        </div>
    )
}

export default Blog