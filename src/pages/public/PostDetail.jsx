import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function PostDetail() {
  const { id } = useParams()

  const [posts, setPosts] = useState([])
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCancelled = false

    async function getPost() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch('https://blogify-oquvchi.vercel.app/api/posts')

        if (!response.ok) {
          throw new Error('Post yuklanmadi')
        }

        const data = await response.json()
        const allPosts = data.posts || []

        const selectedPost = allPosts.find(
          (item) => String(item.id) === String(id)
        )

        if (!selectedPost) {
          throw new Error('Post topilmadi')
        }

        if (!isCancelled) {
          setPosts(allPosts)
          setPost(selectedPost)
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message || 'Xatolik yuz berdi')
        }
      } finally {
        if (!isCancelled) {
          setLoading(false)
        }
      }
    }

    if (id) {
      getPost()
    } else {
      setError('Post ID topilmadi')
      setLoading(false)
    }

    return () => {
      isCancelled = true
    }
  }, [id])

  const relatedPosts = posts
    .filter((item) => String(item.id) !== String(id))
    .sort((a, b) => {
      const aSame = a.category === post?.category ? 1 : 0
      const bSame = b.category === post?.category ? 1 : 0
      return bSame - aSame
    })
    .slice(0, 2)

  if (loading) {
    return (
      <div className="post-detail">
        <div className="post-detail-container">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="post-detail">
        <div className="post-detail-container">
          <Link to="/posts" className="post-detail-back">
            ← Back to Posts
          </Link>
          <p>{error || 'Post topilmadi'}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="post-detail">
      <div className="post-detail-container">
        <Link to="/posts" className="post-detail-back">
          ← Back to Posts
        </Link>

        <article className="post-detail-article">
          {post.category && (
            <span className="post-detail-category">{post.category}</span>
          )}

          <h1>{post.title}</h1>

          <div className="post-detail-meta">
            <span>{post.author}</span>
            {post.createdAt && (
              <span>
                · {new Date(post.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            )}
            {typeof post.views !== 'undefined' && (
              <span>· {post.views} views</span>
            )}
            {post.status && (
              <span className="post-detail-status-inline">{post.status}</span>
            )}
          </div>

          {post.image && (
            <img
              className="post-detail-image"
              src={post.image}
              alt={post.title}
            />
          )}

          <div className="post-detail-body">
            {post.excerpt && (
              <p className="post-detail-excerpt">{post.excerpt}</p>
            )}

            {post.content && (
              <div className="post-detail-text">{post.content}</div>
            )}
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section className="related-posts-section">
            <h2>Related Posts</h2>

            <div className="related-posts-grid">
              {relatedPosts.map((item) => (
                <article className="related-post-card" key={item.id}>
                  <div className="related-post-img-wrap">
                    {item.image && <img src={item.image} alt={item.title} />}
                    {item.category && (
                      <span className="related-post-badge">{item.category}</span>
                    )}
                  </div>

                  <div className="related-post-content">
                    {item.createdAt && (
                      <small className="related-post-date">
                        {new Date(item.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </small>
                    )}

                    <h3>{item.title}</h3>
                    <p>{item.excerpt}</p>

                    <Link
                      to={`/posts/${item.id}`}
                      className="related-post-link"
                    >
                      Read more →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default PostDetail
