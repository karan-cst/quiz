import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Mail, Phone, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";

import {
  loginUser,
  selectAuthLoading,
  selectAuthError,
  selectIsAuthenticated,
  clearErrors,
} from "../../store/slices/authSlice.js";
import FormInput from "../../components/FormInput/FormInput.jsx";

// ── Detect whether the identifier is email or mobile ─────────────────────
const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v.trim());
const isMobile = (v) => /^\+?[0-9]{10,15}$/.test(v.replace(/\s/g, ""));

const validate = ({ identifier }) => {
  const errs = {};
  if (!identifier.trim()) {
    errs.identifier = "Email or mobile number is required";
  } else if (!isEmail(identifier) && !isMobile(identifier)) {
    errs.identifier = "Enter a valid email address or mobile number";
  }
  return errs;
};

// ── Which icon + placeholder to show based on what the user is typing ────
const resolveInputMeta = (value) => {
  if (!value) return { icon: Mail, placeholder: "Email or mobile number" };
  if (/^\+?[0-9]/.test(value))
    return { icon: Phone, placeholder: "Mobile number" };
  return { icon: Mail, placeholder: "Email address" };
};

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isLoading = useSelector(selectAuthLoading("login"));
  const serverError = useSelector(selectAuthError);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  // After login, go back to wherever they came from (or /quiz)
  const from = location.state?.from?.pathname || "/quiz";

  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true });
  }, [isAuthenticated, navigate, from]);

  useEffect(() => () => dispatch(clearErrors()), [dispatch]);

  const handleChange = (e) => {
    setIdentifier(e.target.value);
    if (touched) {
      const errs = validate({ identifier: e.target.value });
      setError(errs.identifier || "");
    }
  };

  const handleBlur = () => {
    setTouched(true);
    const errs = validate({ identifier });
    setError(errs.identifier || "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate({ identifier });
    if (errs.identifier) {
      setError(errs.identifier);
      return;
    }

    // Determine type so backend knows what field to look up
    const payload = isEmail(identifier)
      ? { identifier: identifier.trim().toLowerCase() }
      : { identifier: identifier.replace(/\s/g, "") };

    dispatch(loginUser(payload));
  };

  const { icon, placeholder } = resolveInputMeta(identifier);

  return (
    <div className="min-h-dvh bg-surface flex items-center justify-center p-4">
      {/* Background grid */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#F0A500 1px, transparent 1px), linear-gradient(90deg, #F0A500 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="w-full max-w-md relative animate-fade-in">
        <div className="card p-8 shadow-2xl shadow-black/40">
          {/* Logo */}
          <div className="flex items-center justify-center mb-8">
            <img src="../../../public/logo.png" width={140} alt="" />
            {/* <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center shadow-lg shadow-brand/30">
              <ShieldCheck size={18} className="text-surface" />
            </div>
            <span className="font-syne font-extrabold text-xl tracking-tight">
              <span className="text-brand">SAFE</span>
              <span className="text-ink-primary">LEARN</span>
            </span> */}
          </div>

          {/* Heading */}
          <div className="mb-7">
            <h1 className="font-syne font-bold text-2xl text-ink-primary mb-1">
              Welcome back
            </h1>
            <p className="text-sm text-ink-muted">
              Sign in with your email address or mobile number.
            </p>
          </div>

          {/* Server error banner */}
          {serverError && (
            <div className="mb-5 px-4 py-3 bg-danger-light border border-danger/30 rounded-xl animate-fade-in">
              <p className="text-sm text-danger-text">{serverError}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Dynamic identifier input — switches icon based on input */}
            <FormInput
              label="Email or Mobile"
              id="identifier"
              type="text"
              placeholder={placeholder}
              value={identifier}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched ? error : undefined}
              icon={icon}
              autoComplete="username"
              maxLength={100}
            />

            {/* Input type hint */}
            {identifier && (
              <p className="text-xs text-ink-muted -mt-2 animate-fade-in">
                {isEmail(identifier) && "✓ Recognized as email address"}
                {isMobile(identifier) && "✓ Recognized as mobile number"}
                {!isEmail(identifier) &&
                  !isMobile(identifier) &&
                  identifier.length > 2 &&
                  "Keep typing — enter a full email or 10-digit mobile"}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-surface-border" />
            <span className="text-xs text-ink-muted">new to safelearn?</span>
            <div className="flex-1 h-px bg-surface-border" />
          </div>

          {/* Register link */}
          <Link
            to="/register"
            className="block w-full text-center py-2.5 px-5 border border-surface-muted text-ink-secondary text-sm font-syne font-semibold rounded-xl hover:bg-surface-hover hover:border-ink-muted transition-all duration-150"
          >
            Create an Account
          </Link>
        </div>

        <p className="text-center text-xs text-ink-muted mt-5">
          Intas Pharmaceuticals Ltd.
        </p>
      </div>
    </div>
  );
}
