import { useState } from "react";
import { Link } from "react-router-dom";
import { MailCheck } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import TextField from "../../components/ui/TextField";
import Button from "../../components/ui/Button";
import { authService } from "../../services/auth.service";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError("Enter the email on your account");
      return;
    }
    setError("");
    setIsLoading(true);
    try {
      await authService.forgotPassword(email);
      setSent(true); // Always show success — the API never reveals whether the account exists.
    } catch {
      setSent(true);
    } finally {
      setIsLoading(false);
    }
  };

  if (sent) {
    return (
      <AuthLayout title="Check your inbox" subtitle="">
        <div className="flex flex-col items-center text-center gap-4 py-4">
          <div className="w-14 h-14 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/25 flex items-center justify-center">
            <MailCheck size={24} className="text-[#10B981]" />
          </div>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            If an account exists for <span className="text-[#F8FAFC]">{email}</span>, we've sent
            a link to reset your password. It'll expire in 1 hour.
          </p>
          <Link to="/login" className="text-sm text-[#A78BFA] hover:text-[#C4B5FD] font-medium mt-2">
            Back to log in
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a reset link."
      footer={
        <>
          Remembered it?{" "}
          <Link to="/login" className="text-[#A78BFA] hover:text-[#C4B5FD] font-medium">
            Back to log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <TextField
          label="Email"
          type="email"
          placeholder="you@college.edu"
          value={email}
          error={error}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" isLoading={isLoading} className="mt-2">
          Send reset link
        </Button>
      </form>
    </AuthLayout>
  );
}
