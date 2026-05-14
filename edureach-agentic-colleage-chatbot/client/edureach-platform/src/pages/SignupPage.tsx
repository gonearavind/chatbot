import { useState } from "react";
import { ArrowLeft, Lock, Mail, Phone, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { registerUser } from "../services/auth.service";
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

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fill in required fields");
      return;
    }

    setLoading(true);
    try {
      const data = await registerUser({ name, email, password, phone: phone || undefined });
      login(data.token);
      toast.success("Account created");
      navigate("/");
    } catch (error) {
      const apiError = error as ApiError;
      const message =
        apiError.response?.data?.message ||
        (apiError.code === "ERR_NETWORK"
          ? "Backend server is not running. Start the server on port 5000 and try again."
          : apiError.message) ||
        "Registration failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_0.95fr]">
      <div className="flex items-center justify-center bg-white px-6 py-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-maroon">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <h1 className="font-heading text-4xl font-bold text-gray-950">Create account</h1>
          <p className="mt-3 text-gray-600">
            Save your questions, use the official information assistant, and keep your admission enquiry active.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-2xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition-colors focus:border-maroon"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Email *</label>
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
              <label className="mb-1 block text-sm font-medium text-gray-700">Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-2xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition-colors focus:border-maroon"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder={collegeData.contact.phone}
                  className="w-full rounded-2xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition-colors focus:border-maroon"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-maroon py-3 font-semibold text-white transition-colors hover:bg-maroon-dark disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-maroon hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden bg-[linear-gradient(160deg,_#faf7f5_0%,_#f4e9e5_45%,_#eedbd4_100%)] px-10 py-12 lg:flex lg:flex-col lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-maroon">{collegeData.contact.address}</p>
          <h2 className="mt-4 font-heading text-5xl font-bold leading-tight text-gray-950">
            Start your Sphoorthy enquiry
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-gray-700">
            {collegeData.admissions.supportHours}
          </p>
        </div>
        <div className="rounded-[2rem] border border-maroon/10 bg-white p-7 shadow-xl shadow-maroon/5">
          <h3 className="font-heading text-2xl font-semibold text-gray-950">Official admissions facts</h3>
          <ul className="mt-4 space-y-3 text-gray-700">
            {collegeData.admissions.process.slice(0, 4).map((step) => (
              <li key={step}>• {step}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
