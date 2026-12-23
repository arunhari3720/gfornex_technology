import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "./_auth";
import { useMutation } from "./_hooks";
import { authAPI } from "./_api";
import { PasswordInput } from "./_auth-ui";
import {
  PageHeader,
  Button,
  Field,
  Feedback,
  inputClass,
  cardClass,
} from "./_ui";
export default function MasterRegister() {
  const { token } = useAuth(),
    action = useMutation();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  function submit(e) {
    e.preventDefault();
    if (new TextEncoder().encode(form.password).length > 72) {
      action.setError("Password must be at most 72 UTF-8 bytes.");
      return;
    }
    action.run(
      () =>
        authAPI.register(
          {
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
          },
          token,
        ),
      () => setForm({ name: "", email: "", password: "" }),
    );
  }
  return (
    <>
      <PageHeader
        title="Add master"
        description="Create an additional authorized administrator."
        back="/master"
      />
      <section className={cardClass + " max-w-xl"}>
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
            <ShieldCheck size={23} />
          </span>
          <div>
            <h2 className="font-heading text-xl font-bold text-brand-950">
              Master account
            </h2>
            <p className="text-sm text-slate-500">
              Name, email and password only.
            </p>
          </div>
        </div>
        <Feedback error={action.error} notice={action.notice} />
        <form onSubmit={submit} className="space-y-5">
          <Field label="Full name" required>
            <input
              className={inputClass}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              maxLength={120}
              autoComplete="name"
            />
          </Field>
          <Field label="Email address" required>
            <input
              className={inputClass}
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              autoComplete="email"
            />
          </Field>
          <Field
            label="Password"
            required
            hint="Minimum 12 characters; maximum 72 UTF-8 bytes."
          >
            <PasswordInput
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              minLength={12}
              autoComplete="new-password"
            />
          </Field>
          <div className="flex justify-end">
            <Button type="submit" busy={action.busy}>
              Create master <ArrowRight size={17} />
            </Button>
          </div>
        </form>
      </section>
    </>
  );
}
