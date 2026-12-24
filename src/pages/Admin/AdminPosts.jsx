import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiPlus, FiSearch } from "react-icons/fi";
import { toast } from "react-toastify";
import { API_URL, getAuthHeaders, removeToken } from "../../api/api";

function AdminPosts() {
  let [posts, setPosts] = useState([]);
  let [loading, setLoading] = useState(true);
  let [search, setSearch] = useState("");
  let [category, setCategory] = useState("All");
  let [status, setStatus] = useState("All");
  let [deletingId, setDeletingId] = useState(null);

  let navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    async function loadPosts() {
      try {
        let res = await fetch(`${API_URL}/posts?limit=100`, {
          headers: getAuthHeaders(),
        });

        if (cancelled) return;

        if (res.status === 401 || res.status === 403) {
          removeToken();
          toast.error("Sessiya tugagan, qayta kiring");
          navigate("/auth");
          return;
        }

        if (!res.ok) {
          throw new Error("Postlarni olishda xatolik");
        }

        let data = await res.json();
        if (!cancelled) {
          setPosts(data.posts || []);
        }
      } catch (error) {
        if (!cancelled) {
          toast.error(error.message || "Ma'lumot olishda xatolik");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPosts();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  async function handleDelete(id, title) {
    let confirmed = window.confirm(`"${title}" postini o'chirishni xohlaysizmi?`);
    if (!confirmed) return;

    setDeletingId(id);
    try {
      let res = await fetch(`${API_URL}/posts/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      if (res.status === 401 || res.status === 403) {
        removeToken();
        toast.error("Sessiya tugagan, qayta kiring");
        navigate("/auth");
        return;
      }

      if (!res.ok) {
        throw new Error("Postni o'chirishda xatolik");
      }

      toast.success("Post muvaffaqiyatli o'chirildi!");
      setPosts((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      toast.error(error.message || "O'chirishda xatolik yuz berdi");
    } finally {
      setDeletingId(null);
    }
  }

  let filteredPosts = posts.filter((post) => {
    let matchesSearch = post.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    let matchesCategory = category === "All" || post.category === category;
    let matchesStatus = status === "All" || post.status === status;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A]">Posts</h1>
          <p className="text-sm text-slate-500 mt-1.5">
            Manage, edit, and organize all your blog articles.
          </p>
        </div>

        <Link
          to="/admin/creat"
          className="inline-flex items-center justify-center gap-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors shadow-sm"
        >
          <FiPlus size={18} />
          <span>Create Post</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 flex flex-col md:flex-row gap-3">
        <div className="flex items-center gap-2.5 flex-1 border border-slate-200 rounded-xl px-3.5 py-2.5 focus-within:border-[#4F46E5]">
          <FiSearch className="text-slate-400 shrink-0" size={16} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts by title..."
            className="w-full text-sm text-slate-800 outline-none bg-transparent"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 outline-none focus:border-[#4F46E5] bg-white"
        >
          <option value="All">All Categories</option>
          <option value="Technology">Technology</option>
          <option value="Productivity">Productivity</option>
          <option value="Design">Design</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 outline-none focus:border-[#4F46E5] bg-white"
        >
          <option value="All">All Statuses</option>
          <option value="Published">Published</option>
          <option value="Draft">Draft</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-500">
                <th className="py-3.5 pr-4">Title</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Views</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-500">
                    Loading...
                  </td>
                </tr>
              ) : filteredPosts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-500">
                    Postlar topilmadi
                  </td>
                </tr>
              ) : (
                filteredPosts.map((post) => (
                  <tr
                    key={post.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-4 pr-4 font-semibold text-[#0F172A]">
                      <Link
                        to={`/postDetails/${post.id}`}
                        className="hover:text-[#4F46E5] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </td>

                    <td className="py-4 px-4">
                      <span className="inline-block bg-[#EEF2FF] text-[#4F46E5] text-xs font-medium px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-slate-500 whitespace-nowrap">
                      {post.createdAt ? post.createdAt.slice(0, 10) : "-"}
                    </td>

                    <td className="py-4 px-4 text-slate-500">
                      {post.views ?? 0}
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${
                          post.status === "Published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {post.status || "Published"}
                      </span>
                    </td>

                    <td className="py-4 pl-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-4">
                        <Link
                          to={`/admin/edit/${post.id}`}
                          className="text-sm font-medium text-[#4F46E5] hover:underline"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          disabled={deletingId === post.id}
                          onClick={() => handleDelete(post.id, post.title)}
                          className="text-sm font-medium text-red-500 hover:text-red-700 hover:underline cursor-pointer disabled:opacity-50"
                        >
                          {deletingId === post.id ? "..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminPosts;
