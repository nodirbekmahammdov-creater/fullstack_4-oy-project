
import { Link } from "react-router-dom";

function Info({ post }) {
    if (!post) {
        return null;
    }

    return (
        <section className="post-info-section">
            <div className="post-info-container">

                <Link to="/posts" className="back-to-posts">
                    <span>←</span> Back to Posts
                </Link>

                <span className="info-badge">
                    {post.category}
                </span>

                <h1 className="info-title">
                    {post.title}
                </h1>

                <div className="info-meta">

                    <div className="info-meta-item">
                        <span>👤</span>
                        <span>{post.author}</span>
                    </div>

                    <div className="info-meta-item">
                        <span>📅</span>
                        <span>
                            {new Date(post.createdAt)
                                .toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric"
                                })}
                        </span>
                    </div>

                    <div className="info-meta-item">
                        <span>👁️</span>
                        <span>{post.views}</span>
                    </div>

                </div>

                <div className="info-image">
                    <img
                        src={post.image}
                        alt={post.title}
                    />
                </div>

                <div className="info-content">
                    <p style={{ whiteSpace: "pre-line" }}>
                        {post.content || post.body || post.excerpt}
                    </p>
                </div>

            </div>
        </section>
    );
}

export default Info;
