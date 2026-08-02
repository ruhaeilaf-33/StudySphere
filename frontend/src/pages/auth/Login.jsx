import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import TextField from "../../components/ui/TextField";
import Button from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const validate = () => {
    const next = {};
    if (!form.email) next.email = "Enter your email";
    if (!form.password) next.password = "Enter your password";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    if (!validate()) return;

    setIsLoading(true);
    try {
      await login(form);
      const redirectTo = location.state?.from || "/dashboard";
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setFormError(
        err.response?.status === 401
          ? "That email and password don't match our records."
          : "Something went wrong. Try again in a moment."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to pick up right where you left off."
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/signup" className="text-[#A78BFA] hover:text-[#C4B5FD] font-medium">
            Sign up free
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <TextField
          label="Email"
          type="email"
          placeholder="you@college.edu"
          value={form.email}
          error={errors.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#CBD5E1]">Password</span>
            <Link to="/forgot-password" className="text-xs text-[#A78BFA] hover:text-[#C4B5FD]">
              Forgot password?
            </Link>
          </div>
          <input
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className={`mt-1.5 w-full rounded-xl bg-[#1E293B] border ${
              errors.password ? "border-red-500/60" : "border-[#27324A]"
            } px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 transition-colors`}
          />
          {errors.password && <span className="text-xs text-red-400 mt-1 block">{errors.password}</span>}
        </div>

        {location.state?.resetSuccess && !formError && (
          <div className="text-sm text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/20 rounded-lg px-3.5 py-2.5">
            Password updated. Log in with your new password.
          </div>
        )}

        {formError && (
          <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3.5 py-2.5">
            {formError}
          </div>
        )}

        <Button type="submit" isLoading={isLoading} className="mt-2">
          Log in
        </Button>
      </form>
    </AuthLayout>
  );
}
