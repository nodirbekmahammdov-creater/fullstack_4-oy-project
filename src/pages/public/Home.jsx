
import { useEffect, useState } from 'react'
import hero from '../../assets/images/hero.png'
import Whychoosecard from '../../components/Whychoosecard'
import { parts } from '../../data/WhyChooseBlogify'
import { Link } from 'react-router-dom'

function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function getPosts() {
      try {
        const response = await fetch(
          'https://blogify-oquvchi.vercel.app/api/posts'
        )

        if (!response.ok) {
          throw new Error('Postlarni yuklashda xatolik')
        }

        const data = await response.json()
        setPosts(data.posts || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    getPosts()
  }, [])

  return (
    <div>
      <div className="div-home-p1">
        <div className="div-home-p1-a1">
          <h1 className="div-home-p1-h1">
            Create, Read, <br />Inspire.
          </h1>

          <div className="div-home-p1-a1-text">
            <p>
              Discover stories written by amazing people. Share
              your knowledge and inspire others with your unique
              perspective.
            </p>
          </div>

          <div className="div-home-p1-btn1-2">
            <Link className="Navbar-link posts" to="/Posts">
              Explore Posts →
            </Link>

            <Link className="Navbar-link login" to="/login">
              Get Started →
            </Link>
          </div>
        </div>

        <div className="div-home-p1-a2">
          <img
            className="div-home-p1-a2-img"
            src={hero}
            alt="Blogify hero"
          />
        </div>
      </div>

      <div className="div-home-non-1"></div>

      <div className="div-home-p2">
        <div className="div-home-p2-sarlovha">
          <h1 className="div-home-p2-sarlovha-h1">
            Why Choose Blogify?
          </h1>
        </div>

        <div className="div-home-p2-p1-text">
          <p className="div-home-p2-p1-text-p">
            Built with modern technologies and best practices
            to provide the best blogging experience.
          </p>
        </div>

        <div className="div-home-p2-lists-3">
          {parts.map((item, index) => (
            <Whychoosecard
              key={index}
              image={item.img}
              title={item.title}
              text={item.text}
            />
          ))}
        </div>
      </div>

      <div className="div-home-non-1"></div>

      <div className="div-home-p3-posts-n1">
        <div className="div-home-p3-posts-asosiy-div">
          <div className="div-home-p3-navba">
            <div className="div-home-p3-navbar-sarlavha">
              <h1 className="div-home-p3-navbar-sarlavha-h1">
                Latest Posts
              </h1>

              <p className="div-home-p3-navbar-sarlavha-p">
                Check out our most recent articles
              </p>
            </div>

            <div className="div-home-p3-navbar-veiw-all">
              <Link className="link" to="/posts">
                View All →
              </Link>
            </div>
          </div>

          <div className="div-home-p3-post">
            {loading && <p>Loading posts...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && posts.slice(0, 3).map((post) => (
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
  )
}

export default Home
