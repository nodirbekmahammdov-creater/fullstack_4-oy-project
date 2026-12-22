
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import searchIcon from '../../assets/images/search.gif'

function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchText, setSearchText] = useState('')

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

  const filteredPosts = posts.filter((post) => {
    const categoryMatch =
      selectedCategory === 'All' ||
      post.category?.toLowerCase() === selectedCategory.toLowerCase()

    const searchMatch =
      post.title?.toLowerCase().includes(searchText.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchText.toLowerCase()) ||
      post.category?.toLowerCase().includes(searchText.toLowerCase())

    return categoryMatch && searchMatch
  })

  return (
    <div>
      <div className="div-posts-p1">
        <div className="div-posts-p1-asosiy-div">
          <h1 className="div-posts-p1-asosiy-div-h1">
            Explore Our Posts
          </h1>

          <p className="div-posts-p1-asosiy-div-p">
            Discover amazing content from talented writers across various topics
          </p>

          <div className="div-posts-p1-asosiy-div-search">
            <img
              src={searchIcon}
              alt="Search"
              className="search-icon"
            />

            <form onSubmit={(e) => e.preventDefault()}>
              <input
                className="div-posts-p1-asosiy-div-search-asosiy"
                type="search"
                placeholder="Search posts..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </form>
          </div>
        </div>
      </div>

      <div className="div-posts-p2">
        <div className="div-posts-p2-asosiy-div">

          <div className="div-posts-p2-navbar allmenuposts">

            <button
              className={`Navbar-link ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('All')}
            >
              All
            </button>

            <button
              className={`Navbar-link ${selectedCategory === 'Technology' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('Technology')}
            >
              Technology
            </button>

            <button
              className={`Navbar-link ${selectedCategory === 'Productivity' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('Productivity')}
            >
              Productivity
            </button>

            <button
              className={`Navbar-link ${selectedCategory === 'Design' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('Design')}
            >
              Design
            </button>

          </div>

          <div className="div-posts-p2-navbar-posts">
            <div className="div-home-p3-post">

              {loading && <p>Loading posts...</p>}

              {error && <p>{error}</p>}

              {!loading && !error && filteredPosts.length === 0 && (
                <p className="no-posts">
                  No posts found.
                </p>
              )}

              {!loading && !error && filteredPosts.map((post) => (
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

                  <Link
                    className="div-home-p3-read"
                    to={`/posts/${post.id}`}
                  >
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
