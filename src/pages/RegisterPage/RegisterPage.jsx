import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  User,
  Mail,
  Phone,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  Loader2,
} from "lucide-react";

import {
  registerUser,
  selectAuthLoading,
  selectAuthError,
  selectFieldErrors,
  selectIsAuthenticated,
  clearErrors,
} from "../../store/slices/authSlice.js";
import FormInput from "../../components/FormInput/FormInput.jsx";

// ── Validation ────────────────────────────────────────────────────────────
const validate = ({ name, email, mobile }) => {
  const errs = {};
  if (!name.trim()) errs.name = "Full name is required";
  else if (name.trim().length < 2)
    errs.name = "Name must be at least 2 characters";

  if (!email.trim()) errs.email = "Email address is required";
  else if (!/^\S+@\S+\.\S+$/.test(email))
    errs.email = "Enter a valid email address";

  if (!mobile.trim()) errs.mobile = "Mobile number is required";
  else if (!/^\+?[0-9]{10,15}$/.test(mobile.replace(/\s/g, "")))
    errs.mobile = "Enter a valid mobile number";
  return errs;
};

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoading = useSelector(selectAuthLoading("register"));
  const serverError = useSelector(selectAuthError);
  const fieldErrors = useSelector(selectFieldErrors);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const [form, setForm] = useState({ name: "", email: "", mobile: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) navigate("/terms", { replace: true });
  }, [isAuthenticated, navigate]);

  // Clear Redux errors on unmount
  useEffect(() => () => dispatch(clearErrors()), [dispatch]);

  // Overlay server field errors
  useEffect(() => {
    if (fieldErrors) {
      const mapped = {};
      fieldErrors.forEach(({ field, message }) => {
        mapped[field] = message;
      });
      setErrors((prev) => ({ ...prev, ...mapped }));
    }
  }, [fieldErrors]);

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (touched[field]) {
      // Live-validate touched fields
      const newErrs = validate({ ...form, [field]: e.target.value });
      setErrors((prev) => ({ ...prev, [field]: newErrs[field] }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    const newErrs = validate(form);
    setErrors((prev) => ({ ...prev, [field]: newErrs[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, mobile: true });
    const newErrs = validate(form);
    setErrors(newErrs);
    if (Object.keys(newErrs).length) return;

    dispatch(
      registerUser({
        fullName: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        mobile: form.mobile.replace(/\s/g, ""),
      }),
    );
  };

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
        {/* Card */}
        <div className="card p-8 shadow-2xl shadow-black/40">
          {/* Logo */}
          <div className="flex items-center justify-center mb-5">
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
              Create your account
            </h1>
            {/* <p className="text-sm text-ink-muted">
              Join SafeLearn and start your safety certification journey.
            </p> */}
          </div>

          {/* Server error banner */}
          {serverError && !fieldErrors && (
            <div className="mb-5 px-4 py-3 bg-danger-light border border-danger/30 rounded-xl animate-fade-in">
              <p className="text-sm text-danger-text">{serverError}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <FormInput
              label="Full Name"
              id="name"
              type="text"
              placeholder="e.g. Ravi Mehta"
              value={form.name}
              onChange={handleChange("name")}
              onBlur={handleBlur("name")}
              error={touched.name ? errors.name : undefined}
              icon={User}
              autoComplete="name"
              maxLength={80}
            />

            <FormInput
              label="Email Address"
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange("email")}
              onBlur={handleBlur("email")}
              error={touched.email ? errors.email : undefined}
              icon={Mail}
              autoComplete="email"
            />

            <FormInput
              label="Mobile Number"
              id="mobile"
              type="tel"
              placeholder="+91 98765 43210"
              value={form.mobile}
              onChange={handleChange("mobile")}
              onBlur={handleBlur("mobile")}
              error={touched.mobile ? errors.mobile : undefined}
              icon={Phone}
              autoComplete="tel"
              maxLength={16}
            />

            {/* Terms notice */}
            {/* <p className="text-xs text-ink-muted leading-relaxed pt-1">
              By creating an account you agree to our{" "}
              <span className="text-brand underline underline-offset-2 cursor-pointer">
                Terms of Service
              </span>{" "}
              and{" "}
              <span className="text-brand underline underline-offset-2 cursor-pointer">
                Privacy Policy
              </span>
              .
            </p> */}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating account…
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-surface-border" />
            <span className="text-xs text-ink-muted">
              already have an account?
            </span>
            <div className="flex-1 h-px bg-surface-border" />
          </div>

          {/* Login link */}
          <Link
            to="/login"
            className="block w-full text-center py-2.5 px-5 border border-surface-muted text-ink-secondary text-sm font-syne font-semibold rounded-xl hover:bg-surface-hover hover:border-ink-muted transition-all duration-150"
          >
            Sign In Instead
          </Link>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-ink-muted mt-5">
          Intas Pharmaceuticals Ltd.
        </p>
      </div>
    </div>
  );
}
