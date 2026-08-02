import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import TextField from "../../components/ui/TextField";
import Button from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const validate = () => {
    const next = {};
    if (!form.fullName) next.fullName = "Enter your full name";
    if (!form.email) next.email = "Enter your email";
    if (!form.password) next.password = "Choose a password";
    else if (form.password.length < 8) next.password = "At least 8 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    if (!validate()) return;

    setIsLoading(true);
    try {
      await signup(form);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const apiError = err.response?.data?.email?.[0];
      setFormError(apiError || "Something went wrong creating your account.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Free for students. Set up your dashboard in under two minutes."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-[#A78BFA] hover:text-[#C4B5FD] font-medium">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <TextField
          label="Full name"
          type="text"
          placeholder="Ananya Rao"
          value={form.fullName}
          error={errors.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <TextField
          label="Email"
          type="email"
          placeholder="you@college.edu"
          value={form.email}
          error={errors.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <TextField
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          value={form.password}
          error={errors.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {formError && (
          <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3.5 py-2.5">
            {formError}
          </div>
        )}

        <Button type="submit" isLoading={isLoading} className="mt-2">
          Create account
        </Button>

        <p className="text-xs text-[#64748B] text-center leading-relaxed">
          By signing up you agree to StudySphere's Terms and Privacy Policy.
        </p>
      </form>
    </AuthLayout>
  );
}
