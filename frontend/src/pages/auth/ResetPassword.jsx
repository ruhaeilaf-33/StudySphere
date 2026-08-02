import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import TextField from "../../components/ui/TextField";
import Button from "../../components/ui/Button";
import { authService } from "../../services/auth.service";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const uid = searchParams.get("uid");
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("At least 8 characters");
      return;
    }
    setError("");
    setIsLoading(true);
    try {
      await authService.resetPassword({ uid, token, newPassword: password });
      navigate("/login", { replace: true, state: { resetSuccess: true } });
    } catch {
      setError("This reset link is invalid or has expired.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!uid || !token) {
    return (
      <AuthLayout title="Invalid link">
        <p className="text-sm text-[#94A3B8]">
          This password reset link is missing required information.{" "}
          <Link to="/forgot-password" className="text-[#A78BFA] font-medium">Request a new one</Link>.
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Set a new password" subtitle="Choose something you haven't used before.">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <TextField
          label="New password"
          type="password"
          placeholder="At least 8 characters"
          value={password}
          error={error}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" isLoading={isLoading} className="mt-2">
          Update password
        </Button>
      </form>
    </AuthLayout>
  );
}
