import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { API_URL } from "../api/api";
import PostImage from "../components/PostImage";

function RelaThing({ currentPost, initialRelated = [] }) {
  let [fallbackPosts, setFallbackPosts] = useState([]);

  useEffect(() => {
    if (initialRelated.length > 0) return;

    let cancelled = false;
    async function getData() {
      try {
        let res = await fetch(`${API_URL}/posts?limit=12`);

        if (!res.ok) {
          throw new Error("API da xatolik");
        }

        let data = await res.json();
        let filtered = (data.posts || []).filter(
          (post) =>
            post.id !== currentPost.id &&
            post.category === currentPost.category
        );
        if (!cancelled) {
          setFallbackPosts(filtered);
        }
      } catch (error) {
        if (!cancelled) {
          console.log(error);
          toast.error("Ma'lumot olishda xatolik");
        }
      }
    }

    getData();
    return () => {
      cancelled = true;
    };
  }, [currentPost, initialRelated.length]);

  let posts = initialRelated.length > 0 ? initialRelated : fallbackPosts;

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="related-posts-section">
      <div className="related-posts-container">
        <h2 className="related-posts-title">Related Posts</h2>

        <div className="related-posts-grid">
          {posts.slice(0, 2).map((post) => (
            <article className="post-card" key={post.id}>
              <div className="post-image">
                <PostImage image={post.image} alt={post.title} />

                <span className="post-badge">{post.category}</span>
              </div>

              <div className="post-body">
                <div className="post-date">
                  <span>📅</span>

                  <span>
                    {new Date(post.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <h3>{post.title}</h3>

                <p>{post.excerpt}</p>

                <Link to={`/postDetails/${post.id}`} className="read-more">
                  Read more <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RelaThing;
