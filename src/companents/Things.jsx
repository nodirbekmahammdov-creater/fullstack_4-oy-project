import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { API_URL } from "../api/api";
import PostImage from "../components/PostImage";

function Things({ search = "", page = 1, setPage }) {
  let [posts, setPosts] = useState([]);
  let [category, setCategory] = useState("All");
  let [pages, setPages] = useState(1);
  let [loading, setLoading] = useState(true);

  useEffect(() => {
    let controller = new AbortController();

    async function getData() {
      try {
        let params = new URLSearchParams();
        params.set("page", String(page));
        params.set("limit", "9");

        if (category !== "All") {
          params.set("category", category);
        }

        if (search.trim()) {
          params.set("search", search.trim());
        }

        let res = await fetch(`${API_URL}/posts?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("API da xatolik");
        }

        let data = await res.json();
        setPosts(data.posts || []);
        setPages(data.pages || 1);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.log(error);
        toast.error("Ma'lumot olishda xatolik");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getData();
    return () => controller.abort();
  }, [category, search, page]);

  let categories = ["All", "Technology", "Productivity", "Design"];

  function handleCategorySelect(item) {
    setCategory(item);
    setLoading(true);
    if (setPage) {
      setPage(1);
    }
  }

  return (
    <section className="things-section">
      <div className="things-container">
        <div className="category-tabs-wrapper">
          <div className="category-tabs">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => handleCategorySelect(item)}
                className={`category-tab ${category === item ? "active" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-16 text-slate-500 text-sm">
            Loading posts...
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16 text-slate-500 text-sm">
            No posts found.
          </div>
        ) : (
          <>
            <div className="posts-grid">
              {posts.map((post) => (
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

            {pages > 1 && setPage && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => {
                    setLoading(true);
                    setPage((p) => p - 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  ← Prev
                </button>

                {Array.from({ length: pages }, (_, idx) => idx + 1).map(
                  (num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        setLoading(true);
                        setPage(num);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={`w-10 h-10 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                        page === num
                          ? "bg-[#4F46E5] text-white"
                          : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {num}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={page >= pages}
                  onClick={() => {
                    setLoading(true);
                    setPage((p) => p + 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Things;
