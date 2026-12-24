import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiFileText, FiLayers, FiTrendingUp, FiUsers } from "react-icons/fi";
import { toast } from "react-toastify";
import { API_URL, getAuthHeaders, removeToken } from "../../api/api";

function formatViews(num) {
  if (!num) return "0";
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return String(num);
}

function Dashboard() {
  let [stats, setStats] = useState({
    totalPosts: 0,
    published: 0,
    drafts: 0,
    totalViews: 0,
    recentPosts: [],
  });
  let [categoriesCount, setCategoriesCount] = useState(0);
  let [loading, setLoading] = useState(true);
  let [deletingId, setDeletingId] = useState(null);
  let [refreshKey, setRefreshKey] = useState(0);

  let navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      try {
        let [statsRes, catRes] = await Promise.all([
          fetch(`${API_URL}/stats`, { headers: getAuthHeaders() }),
          fetch(`${API_URL}/categories`),
        ]);

        if (cancelled) return;

        if (statsRes.status === 401 || statsRes.status === 403) {
          removeToken();
          toast.error("Sessiya tugagan, qayta kiring");
          navigate("/auth");
          return;
        }

        if (!statsRes.ok) {
          throw new Error("Statistika ma'lumotlarini olishda xatolik");
        }

        let statsData = await statsRes.json();
        if (!cancelled) {
          setStats(statsData);
        }

        if (catRes.ok) {
          let catData = await catRes.json();
          if (!cancelled) {
            setCategoriesCount(Array.isArray(catData) ? catData.length : 0);
          }
        }
      } catch (error) {
        if (!cancelled) {
          console.log(error);
          toast.error(error.message || "Ma'lumot olishda xatolik");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDashboard();
    return () => {
      cancelled = true;
    };
  }, [navigate, refreshKey]);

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
      setLoading(true);
      setRefreshKey((k) => k + 1);
    } catch (error) {
      toast.error(error.message || "O'chirishda xatolik yuz berdi");
    } finally {
      setDeletingId(null);
    }
  }

  let statCards = [
    {
      label: "Total Posts",
      value: stats.totalPosts,
      badge: "+12%",
      icon: <FiFileText size={20} />,
      iconBg: "bg-[#EEF2FF] text-[#4F46E5]",
    },
    {
      label: "Categories",
      value: categoriesCount,
      badge: `+${categoriesCount}`,
      icon: <FiLayers size={20} />,
      iconBg: "bg-[#F3E8FF] text-[#7C3AED]",
    },
    {
      label: "Total Views",
      value: formatViews(stats.totalViews),
      badge: "+23%",
      icon: <FiTrendingUp size={20} />,
      iconBg: "bg-[#ECFDF5] text-[#10B981]",
    },
    {
      label: "Published Posts",
      value: stats.published,
      badge: `${stats.drafts} Draft`,
      icon: <FiUsers size={20} />,
      iconBg: "bg-[#EEF2FF] text-[#4F46E5]",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0F172A]">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1.5">
          Welcome back! Here&apos;s an overview of your blog.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center justify-between mb-5">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.iconBg}`}
              >
                {card.icon}
              </div>
              <span className="text-xs font-semibold text-emerald-600">
                {card.badge}
              </span>
            </div>

            <div className="text-2xl font-bold text-[#0F172A]">
              {loading ? "..." : card.value}
            </div>
            <p className="text-sm text-slate-500 mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Posts Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">Recent Posts</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage and monitor your latest content
            </p>
          </div>

          <Link
            to="/admin/posts"
            className="text-sm font-medium text-[#4F46E5] hover:underline"
          >
            View all posts →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-500">
                <th className="py-3.5 pr-4">Title</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-slate-500">
                    Loading...
                  </td>
                </tr>
              ) : stats.recentPosts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-slate-500">
                    Hozircha postlar yo&apos;q
                  </td>
                </tr>
              ) : (
                stats.recentPosts.map((post) => (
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

export default Dashboard;
