import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginUser } from "../services/auth.service";
import { useAuth } from "../context/AuthContext";
import { collegeData } from "../data/collegeData";

type ApiError = {
  code?: string;
  message?: string;
  response?: {
    data?: {
      message?: string;
    };
  };
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const data = await loginUser({ email, password });
      login(data.token);
      toast.success("Welcome back!");
      navigate("/");
    } catch (error) {
      const apiError = error as ApiError;
      const message =
        apiError.response?.data?.message ||
        (apiError.code === "ERR_NETWORK"
          ? "Backend server is not running. Start the server on port 5000 and try again."
          : apiError.message) ||
        "Login failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[0.95fr_1.05fr]">
      <div className="flex items-center justify-center bg-cream px-6 py-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-maroon">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <h1 className="font-heading text-4xl font-bold text-gray-950">Sign in</h1>
          <p className="mt-3 text-gray-600">
            Access the Sphoorthy assistant, save enquiries, and continue your admissions conversation.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition-colors focus:border-maroon"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-2xl border border-gray-200 py-3 pl-10 pr-12 outline-none transition-colors focus:border-maroon"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-maroon"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p
                className="mt-2 cursor-pointer text-xs text-gray-500 hover:text-maroon"
                onClick={() =>
                  alert("Please contact college administration or use the official portal to reset your password.")
                }
              >
                Forgot Password?
              </p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-maroon py-3 font-semibold text-white transition-colors hover:bg-maroon-dark disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="font-semibold text-maroon hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden bg-[linear-gradient(135deg,_#7B1E2B_0%,_#59131d_40%,_#1e1e1e_100%)] px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-300">{collegeData.identity.statusLine}</p>
          <h2 className="mt-4 font-heading text-5xl font-bold leading-tight">{collegeData.identity.name}</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">{collegeData.identity.officialQuotes[0].text}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {collegeData.overviewCards.map((card) => (
            <div key={card.label} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <p className="text-3xl font-bold text-amber-300">{card.value}</p>
              <p className="mt-2 text-sm text-white/75">{card.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
