import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { toast } from "react-toastify";
import logo from "../../assets/Imags/SVG.svg";
import luck from "../../assets/Imags/login.png";
import { API_URL, getToken, setToken } from "../../api/api";

function Login() {
  let [showeys, setShoweys] = useState(false);
  let [login, setLogin] = useState("");
  let [password, setPassword] = useState("");
  let [loading, setLoading] = useState(false);

  let navigate = useNavigate();

  if (getToken()) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!login.trim() || !password.trim()) {
      toast.error("Login va parolni kiriting");
      return;
    }

    setLoading(true);
    try {
      let res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login: login.trim(),
          password,
        }),
      });

      let data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || data.error || "Login yoki parol noto'g'ri");
      }

      setToken(data.token);
      toast.success("Tizimga muvaffaqiyatli kirdingiz!");
      navigate("/admin");
    } catch (error) {
      toast.error(error.message || "Kirishda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full min-h-screen bg-white">
      {/* Chap tomon */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-[400px] flex flex-col gap-7">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-6" />
            <span className="text-xl font-bold text-[#4F39F6]">Blogify</span>
          </Link>

          <Link to="/" className="text-sm text-gray-700 hover:text-indigo-600">
            ← Back to Home
          </Link>

          <div className="border border-gray-200 rounded-xl p-7 shadow-sm bg-white">
            <h1 className="text-2xl font-bold text-[#101828]">Welcome Back</h1>

            <p className="text-sm text-gray-500 mt-2 mb-6">
              Enter your credentials to access your account
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Login / Email */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-[#101828]">
                  Email / Login
                </label>

                <input
                  type="text"
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  placeholder="admin"
                  className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-indigo-600"
                  required
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-[#101828]">
                  Password
                </label>

                <div className="flex justify-between items-center border border-gray-200 rounded-lg px-3 py-3 gap-2 focus-within:border-indigo-600">
                  <input
                    type={showeys ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full min-w-0 text-sm outline-none"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShoweys(!showeys)}
                    className="cursor-pointer text-gray-500 hover:text-gray-700"
                    aria-label="Toggle password visibility"
                  >
                    {showeys ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Login */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#4F39F6] text-white py-3 rounded-lg cursor-pointer hover:bg-indigo-700 shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed font-medium text-sm"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() =>
                  toast.info("Admin kirish uchun: login — admin, parol — admin123")
                }
                className="text-[#4F39F6] hover:underline cursor-pointer bg-transparent border-none font-medium"
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* O'ng tomon */}
      <div className="hidden lg:flex w-1/2 bg-[#F2F1FE] min-h-screen items-center justify-center p-8">
        <div className="flex flex-col items-center text-center">
          <img src={luck} alt="Login" className="w-[420px] max-w-full h-auto" />

          <h4 className="text-2xl font-bold text-[#101828] -mt-5">
            Start Your Journey
          </h4>

          <p className="text-sm text-gray-500 mt-3 max-w-[320px]">
            Join thousands of creators sharing their stories on Blogify
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
