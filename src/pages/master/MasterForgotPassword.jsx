import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { AuthShell } from "./_auth-ui";
import { authAPI } from "./_api";
import { useMutation } from "./_hooks";
import { Button, Field, Feedback, inputClass } from "./_ui";
export default function MasterForgotPassword() {
  const [email, setEmail] = useState(""),
    [sent, setSent] = useState(false);
  const action = useMutation();
  return (
    <AuthShell
      title="Forgot password?"
      subtitle="Enter the email associated with your master account."
    >
      <Feedback error={action.error} />
      {sent ? (
        <div className="rounded-2xl border border-brand-100 bg-white p-5">
          <CheckCircle2 size={30} className="text-emerald-600" />
          <h2 className="mt-3 font-heading text-xl font-bold text-brand-950">
            Check your email
          </h2>
          <p className="my-3 text-sm leading-6 text-slate-500">
            If the account exists, you’ll receive a reset link valid for 15
            minutes.
          </p>
          <Link to="/master/login" className="text-sm font-bold text-brand-600">
            Back to sign in
          </Link>
        </div>
      ) : (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            action.run(
              () => authAPI.forgot({ email: email.trim() }),
              () => setSent(true),
            );
          }}
        >
          <Field label="Email address" required>
            <input
              className={inputClass}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </Field>
          <Button type="submit" busy={action.busy} className="w-full">
            Send reset link <ArrowRight size={17} />
          </Button>
          <Link
            to="/master/login"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-brand-600"
          >
            <ArrowLeft size={16} /> Back to sign in
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
