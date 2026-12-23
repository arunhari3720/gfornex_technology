import { useState } from "react";
import { Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "./_auth";
import { useMutation } from "./_hooks";
import { AuthShell, PasswordInput } from "./_auth-ui";
import { Button, Field, Feedback, inputClass } from "./_ui";
export default function MasterLogin() {
  const auth = useAuth(),
    navigate = useNavigate(),
    location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const action = useMutation();
  if (auth.token && auth.master) return <Navigate to="/master" replace />;
  function submit(e) {
    e.preventDefault();
    action.run(
      () => auth.login({ email: form.email.trim(), password: form.password }),
      () => {
        const from = location.state?.from;
        navigate(
          typeof from === "string" &&
            /^\/master(?:\/|$)/.test(from) &&
            !from.startsWith("/master/login")
            ? from
            : "/master",
          { replace: true },
        );
      },
    );
  }
  return (
    <AuthShell
      title="Master sign in"
      subtitle="Access your Gfornex administration panel."
    >
      <Feedback
        error={action.error || auth.error}
        notice={location.state?.notice}
      />
      <form onSubmit={submit} className="space-y-5">
        <Field label="Email address" required>
          <input
            className={inputClass}
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="admin@example.com"
            autoComplete="username"
            required
          />
        </Field>
        <Field label="Password" required>
          <PasswordInput
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            autoComplete="current-password"
          />
        </Field>
        <div className="flex justify-end">
          <Link
            to="/master/forgot-password"
            className="text-sm font-semibold text-brand-600 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <Button type="submit" busy={action.busy} className="w-full py-3.5">
          Sign in <ArrowRight size={18} />
        </Button>
      </form>
      <div className="mt-7 flex gap-3 rounded-2xl border border-brand-100 bg-white p-4 text-xs leading-6 text-slate-500">
        <ShieldCheck size={19} className="shrink-0 text-brand-600" />
        Initial master setup is done through the backend. Signed-in masters can
        add administrators inside the panel.
      </div>
    </AuthShell>
  );
}
