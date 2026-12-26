import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiUpload, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import { API_URL, getAuthHeaders, removeToken } from "../../api/api";
import PostImage from "../../components/PostImage";

function compressImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    let reader = new FileReader();
    reader.onload = (event) => {
      let img = new Image();
      img.onload = () => {
        let maxWidth = 900;
        let scale = img.width > maxWidth ? maxWidth / img.width : 1;
        let canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        let ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = () => reject(new Error("Rasmni o'qib bo'lmadi"));
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error("Faylni o'qishda xatolik"));
    reader.readAsDataURL(file);
  });
}

function PostForm({ id }) {
  let isEditMode = Boolean(id);

  let [title, setTitle] = useState("");
  let [excerpt, setExcerpt] = useState("");
  let [content, setContent] = useState("");
  let [category, setCategory] = useState("");
  let [status, setStatus] = useState("Published");
  let [image, setImage] = useState("");
  let [loading, setLoading] = useState(isEditMode);
  let [submitting, setSubmitting] = useState(false);
  let [isDragging, setIsDragging] = useState(false);

  let fileInputRef = useRef(null);
  let navigate = useNavigate();

  useEffect(() => {
    if (!isEditMode) return;

    let cancelled = false;
    async function loadPost() {
      try {
        let res = await fetch(`${API_URL}/posts/${id}`, {
          headers: getAuthHeaders(),
        });

        if (!res.ok) {
          throw new Error("Post topilmadi");
        }

        let data = await res.json();
        let item = data.post ?? data;

        if (!cancelled) {
          setTitle(item.title || "");
          setExcerpt(item.excerpt || "");
          setContent(item.content || "");
          setCategory(item.category || "");
          setStatus(item.status || "Published");
          setImage(item.image || "");
        }
      } catch (error) {
        if (!cancelled) {
          toast.error(error.message || "Postni yuklashda xatolik");
          navigate("/admin/posts");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPost();
    return () => {
      cancelled = true;
    };
  }, [id, isEditMode, navigate]);

  async function handleFileSelect(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Faqat PNG, JPG yoki WEBP rasm yuklang");
      return;
    }

    try {
      let dataUrl = await compressImageToDataUrl(file);
      setImage(dataUrl);
    } catch (error) {
      toast.error(error.message || "Rasmni qayta ishlashda xatolik");
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    let file = e.dataTransfer.files?.[0];
    handleFileSelect(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Post sarlavhasini kiriting");
      return;
    }

    if (!content.trim()) {
      toast.error("Post matnini kiriting");
      return;
    }

    if (!category) {
      toast.error("Kategoriyani tanlang");
      return;
    }

    let generatedExcerpt =
      excerpt.trim() ||
      (content.trim().length > 140
        ? `${content.trim().slice(0, 140)}...`
        : content.trim());

    let payload = {
      title: title.trim(),
      excerpt: generatedExcerpt,
      content: content.trim(),
      category,
      status,
      image:
        image.trim() ||
        `https://picsum.photos/seed/blogify-${Date.now()}/1200/700`,
    };

    setSubmitting(true);
    try {
      let endpoint = isEditMode ? `${API_URL}/posts/${id}` : `${API_URL}/posts`;
      let method = isEditMode ? "PUT" : "POST";

      let res = await fetch(endpoint, {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      if (res.status === 401 || res.status === 403) {
        removeToken();
        toast.error("Sessiya tugagan, qayta kiring");
        navigate("/auth");
        return;
      }

      let data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || data.error || "Saqlashda xatolik yuz berdi");
      }

      toast.success(
        isEditMode
          ? "Post muvaffaqiyatli yangilandi!"
          : "Yangi post muvaffaqiyatli yaratildi!"
      );
      navigate("/admin");
    } catch (error) {
      toast.error(error.message || "Xatolik yuz berdi");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-500 text-sm">
        Loading post...
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0F172A]">
          {isEditMode ? "Edit Post" : "Create New Post"}
        </h1>
        <p className="text-sm text-slate-500 mt-1.5">
          {isEditMode
            ? "Update the details of your blog post"
            : "Fill in the details to create a new blog post"}
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start"
      >
        {/* Left: Main Content Card */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-[#0F172A]">
              Post Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter post title..."
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#4F46E5] transition-colors"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-[#0F172A]">
              Excerpt{" "}
              <span className="text-xs font-normal text-slate-400">
                (Optional)
              </span>
            </label>
            <input
              type="text"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Short summary for post cards..."
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#4F46E5] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-[#0F172A]">
              Content
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your post content here..."
              rows={14}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#4F46E5] transition-colors resize-y min-h-[280px]"
              required
            />
          </div>
        </div>

        {/* Right: Settings, Image, Actions */}
        <div className="flex flex-col gap-6">
          {/* Post Settings Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] flex flex-col gap-4">
            <h2 className="text-lg font-bold text-[#0F172A]">Post Settings</h2>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0F172A]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 outline-none focus:border-[#4F46E5] bg-white cursor-pointer"
                required
              >
                <option value="">Select category</option>
                <option value="Technology">Technology</option>
                <option value="Productivity">Productivity</option>
                <option value="Design">Design</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#0F172A]">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-700 outline-none focus:border-[#4F46E5] bg-white cursor-pointer"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>

          {/* Featured Image Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] flex flex-col gap-4">
            <h2 className="text-lg font-bold text-[#0F172A]">Featured Image</h2>

            {image ? (
              <div className="relative rounded-xl overflow-hidden border border-slate-200">
                <PostImage
                  image={image}
                  alt="Preview"
                  className="w-full h-44 object-cover block"
                />
                <button
                  type="button"
                  onClick={() => setImage("")}
                  className="absolute top-2.5 right-2.5 bg-slate-900/75 hover:bg-slate-900 text-white p-1.5 rounded-full cursor-pointer"
                  aria-label="Remove image"
                >
                  <FiX size={14} />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl px-5 py-9 text-center cursor-pointer transition-colors ${
                  isDragging
                    ? "border-[#4F46E5] bg-[#EEF2FF]/50"
                    : "border-slate-200 hover:border-[#4F46E5]"
                }`}
              >
                <FiUpload
                  size={24}
                  className="mx-auto text-slate-400 mb-3"
                />
                <p className="text-sm font-medium text-slate-600">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  PNG, JPG or WEBP
                </p>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => handleFileSelect(e.target.files?.[0])}
              className="hidden"
            />

            <input
              type="url"
              value={image.startsWith("data:") ? "" : image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Or paste image URL..."
              className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 outline-none focus:border-[#4F46E5]"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium py-3 px-5 rounded-xl shadow-sm transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting
                ? "Saving..."
                : isEditMode
                ? "Update Post"
                : status === "Draft"
                ? "Save Draft"
                : "Publish Post"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium py-3 px-5 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function Creatposts() {
  let { id } = useParams();
  return <PostForm key={id || "create"} id={id} />;
}

export default Creatposts;
