import { FiSearch } from "react-icons/fi";

function PostsHero({ search = "", setSearch }) {
  return (
    <section className="posts-hero">
      <div className="posts-hero-container">
        <h1>Explore Our Posts</h1>
        <p>
          Discover amazing content from talented writers across various topics
        </p>

        <div className="posts-search-box">
          <span>
            <FiSearch size={16} />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch && setSearch(e.target.value)}
            placeholder="Search posts..."
          />
        </div>
      </div>
    </section>
  );
}

export default PostsHero;
