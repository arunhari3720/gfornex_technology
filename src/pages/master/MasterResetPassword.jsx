import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { KeyRound } from "lucide-react";
import { AuthShell, PasswordInput } from "./_auth-ui";
import { useMutation } from "./_hooks";
import { authAPI } from "./_api";
import { Feedback, Field, Button } from "./_ui";
export default function MasterResetPassword() {
  const [params] = useSearchParams(),
    token = params.get("token") || "",
    navigate = useNavigate();
  const valid = /^[a-f0-9]{64}$/.test(token),
    [password, setPassword] = useState(""),
    [confirm, setConfirm] = useState("");
  const action = useMutation();
  function submit(e) {
    e.preventDefault();
    if (password !== confirm) {
      action.setError("Passwords do not match.");
      return;
    }
    if (new TextEncoder().encode(password).length > 72) {
      action.setError("Password must be at most 72 UTF-8 bytes.");
      return;
    }
    action.run(
      () => authAPI.reset({ token, password }),
      () =>
        navigate("/master/login", {
          replace: true,
          state: { notice: "Password updated. Sign in again." },
        }),
    );
  }
  return (
    <AuthShell title="Reset password" subtitle="Choose a new master password.">
      <Feedback
        error={
          action.error ||
          (!valid
            ? "This reset link is missing or invalid. Request a new link."
            : "")
        }
      />
      {valid ? (
        <form onSubmit={submit} className="space-y-5">
          <Field label="New password" required hint="Minimum 12 characters.">
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={12}
              autoComplete="new-password"
            />
          </Field>
          <Field label="Confirm password" required>
            <PasswordInput
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              minLength={12}
              autoComplete="new-password"
            />
          </Field>
          <Button type="submit" busy={action.busy} className="w-full">
            <KeyRound size={17} /> Reset password
          </Button>
        </form>
      ) : (
        <Link
          to="/master/forgot-password"
          className="text-sm font-semibold text-brand-600"
        >
          Request another reset link
        </Link>
      )}
    </AuthShell>
  );
}
