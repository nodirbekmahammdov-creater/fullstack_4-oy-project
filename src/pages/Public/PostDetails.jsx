import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Info from "../../companents/Info";
import RelaThings from "../../companents/RelaThings";
import { API_URL } from "../../api/api";

function PostDetails() {
  let { id } = useParams();

  let [post, setPost] = useState(null);
  let [related, setRelated] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  useEffect(() => {
    let controller = new AbortController();

    async function getData() {
      setLoading(true);
      setPost(null);
      setRelated([]);
      setError("");

      try {
        let res = await fetch(`${API_URL}/posts/${id}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("Post topilmadi");
        }

        let data = await res.json();
        let item = data.post ?? data;

        if (!controller.signal.aborted) {
          setPost(item);
          setRelated(Array.isArray(data.related) ? data.related : []);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message || "Postni yuklashda xatolik");
          toast.error(err.message || "Postni yuklashda xatolik");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    window.scrollTo(0, 0);
    getData();

    return () => controller.abort();
  }, [id]);

  if (error) {
    return (
      <div className="py-24 text-center px-6">
        <h2 className="text-xl font-bold text-slate-800 mb-3">{error}</h2>
        <Link
          to="/posts"
          className="text-sm font-medium text-[#4F46E5] hover:underline"
        >
          ← Back to Posts
        </Link>
      </div>
    );
  }

  if (loading || !post) {
    return (
      <div className="py-24 text-center text-slate-500 text-sm">
        Loading post...
      </div>
    );
  }

  return (
    <>
      <Info post={post} />
      <RelaThings currentPost={post} initialRelated={related} />
    </>
  );
}

export default PostDetails;
