
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://blogify-oquvchi.vercel.app/api/posts')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Posts yuklanmadi')
        }
        return res.json()
      })
      .then((data) => {
        setPosts(data.posts || [])
        setLoading(false)
      })
      .catch(() => {
        setError('Xatolik yuz berdi. Qayta urinib ko‘ring.')
        setLoading(false)
      })
  }, [])

  return (
    <div>
      <div className="div-posts-p1">
        <div className="div-posts-p1-asosiy-div">
          <h1 className="div-posts-p1-asosiy-div-h1">Explore Our Posts</h1>

          <p className="div-posts-p1-asosiy-div-p">
            Discover amazing content from talented writers across various topics
          </p>

          <div className="div-posts-p1-asosiy-div-search">
            <form action="">
              <input
                className="div-posts-p1-asosiy-div-search-asosiy"
                type="search"
                placeholder="search posts..."
              />
            </form>
          </div>
        </div>
      </div>

      <div className="div-posts-p2">
        <div className="div-posts-p2-asosiy-div">
          <div className="div-posts-p2-navbar">
            <Link className="Navbar-link all" to="/Posts">
              All
            </Link>

            <Link className="Navbar-link post" to="/Posts">
              Technology
            </Link>

            <Link className="Navbar-link post" to="/Posts">
              Productivity
            </Link>

            <Link className="Navbar-link post" to="/Posts">
              Design
            </Link>
          </div>

          <div className="div-posts-p2-navbar-posts">
            <div className="div-home-p3-post">
              {loading && <p>Loading posts...</p>}

              {error && <p>{error}</p>}

              {!loading && !error && posts.map((post) => (
                <div className="post-card" key={post.id}>
                  <img src={post.image} alt={post.title} />

                  <div className="post-card-content">
                    <span>{post.category}</span>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>

                    <small>
                      {post.author} · {new Date(post.createdAt).toLocaleDateString('en-US')}
                    </small>
                  </div>

                  <Link className="div-home-p3-read" to="/postdetail">
                    Read more →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Posts
