import { useState } from "react";
import { BarChart3, Mail, Lock, Eye, EyeOff, Check } from "lucide-react";

const MARKETS = [
  { rank: 1, name: "United States", score: 86, bar: "bg-[#0f4a38]" },
  { rank: 2, name: "Germany", score: 82, bar: "bg-[#14805c]" },
  { rank: 3, name: "Japan", score: 78, bar: "bg-[#1a9468]" },
];

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59A14.5 14.5 0 0 1 9.5 24c0-1.59.28-3.14.76-4.59l-7.98-6.19A23.99 23.99 0 0 0 0 24c0 3.77.9 7.35 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export default function LoginPage({ onLogin, onDemo, onRequestAccess, onGoogle }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin?.({ email, password, remember });
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#f5f7f6] font-sans text-[#11262e] antialiased lg:grid-cols-[4fr_5fr]">
      {/* Left panel */}
      <aside className="flex flex-col justify-between border-r border-[#e3e8e6] bg-white px-6 py-8 sm:px-14 lg:min-h-screen">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f4a38] text-white">
            <BarChart3 className="h-5 w-5" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <p className="text-[17px] font-semibold tracking-tight text-[#0f4a38]">
              LankaExport
            </p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-[#5b6b72]">
              Intelligence
            </p>
          </div>
        </div>

        {/* Hero */}
        <div className="my-12 max-w-[526px] lg:my-0">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0f8a5f]">
            Your next export opportunity
          </p>
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#11262e] sm:text-[40px]">
            Find the right market for your product.
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-[#5b6b72]">
            Discover global opportunities for Sri Lankan exports through
            data-driven market intelligence.
          </p>

          {/* Preview card */}
          <div className="mt-8 rounded-xl border border-[#e3e8e6] bg-[#f5f7f6] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#11262e]">
                Top recommended markets
              </h2>
              <span className="rounded bg-[#fdf1d6] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#b7791f]">
                Demo
              </span>
            </div>

            <ul className="space-y-3">
              {MARKETS.map((m) => (
                <li key={m.rank} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e3f1ea] text-[11px] font-bold text-[#0f4a38]">
                    {m.rank}
                  </span>
                  <span className="w-[100px] shrink-0 text-[13px] font-semibold">
                    {m.name}
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e3e8e6]">
                    <div
                      className={`h-full rounded-full ${m.bar}`}
                      style={{ width: `${m.score * 0.85}%` }}
                    />
                  </div>
                  <span className="w-[52px] shrink-0 text-right">
                    <span className="text-base font-bold text-[#0f4a38]">
                      {m.score}
                    </span>
                    <span className="text-[11px] text-[#7b8a90]">/100</span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[11px] leading-snug text-[#7b8a90]">
              Illustrative demo ranking. A score compares options for your
              criteria; it is not a probability of success.
            </p>
          </div>
        </div>

        <p className="hidden text-xs text-[#7b8a90] lg:block">
          LankaExport Intelligence · A clearer view of your next market.
        </p>
      </aside>

      {/* Right panel */}
      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-[420px] rounded-2xl border border-[#e3e8e6] bg-white p-8 shadow-[0_1px_2px_rgba(17,38,46,0.04),0_8px_24px_rgba(17,38,46,0.04)]">
          <h2 className="text-[28px] font-bold tracking-tight text-[#11262e]">
            Welcome back
          </h2>
          <p className="mt-1.5 text-sm leading-snug text-[#5b6b72]">
            Sign in to your exporter workspace to continue your analysis.
          </p>

          <button
            type="button"
            onClick={onGoogle}
            className="mt-6 flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-[#dbe2df] bg-white text-sm font-semibold text-[#11262e] transition hover:border-[#c3ccc8] hover:bg-[#f9fbfa] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14805c]/40"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#e3e8e6]" />
            <span className="text-xs text-[#5b6b72]">or sign in with email</span>
            <span className="h-px flex-1 bg-[#e3e8e6]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold">
                Work email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5b6b72]" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="h-11 w-full rounded-lg border border-[#dbe2df] bg-white pl-10 pr-3 text-sm text-[#11262e] placeholder:text-[#7b8a90] transition focus:border-[#14805c] focus:outline-none focus:ring-2 focus:ring-[#14805c]/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-semibold">
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs font-semibold text-[#0f8a5f] transition hover:text-[#0f4a38] hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5b6b72]" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="h-11 w-full rounded-lg border border-[#dbe2df] bg-white pl-10 pr-11 text-sm text-[#11262e] placeholder:text-[#11262e] transition focus:border-[#14805c] focus:outline-none focus:ring-2 focus:ring-[#14805c]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#5b6b72] transition hover:bg-[#f5f7f6] hover:text-[#11262e]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Remember */}
            <label className="flex cursor-pointer select-none items-center gap-2.5 text-[13px]">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="peer sr-only"
              />
              <span className="flex h-[18px] w-[18px] items-center justify-center rounded border border-[#c3ccc8] bg-white text-white transition peer-checked:border-[#0f4a38] peer-checked:bg-[#0f4a38] peer-focus-visible:ring-2 peer-focus-visible:ring-[#14805c]/40 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
                <Check className="h-3 w-3" strokeWidth={3.5} />
              </span>
              Keep me signed in on this device
            </label>

            <button
              type="submit"
              className="h-12 w-full rounded-lg bg-[#0f4a38] text-sm font-semibold text-white shadow-sm transition hover:bg-[#0b3a2c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14805c]/50 focus-visible:ring-offset-2 active:scale-[0.99]"
            >
              Sign in
            </button>
          </form>

          {/* Demo */}
          <div className="mt-5 flex items-center justify-between gap-4 rounded-lg bg-[#e8f3ed] px-4 py-3">
            <div>
              <p className="text-xs font-bold text-[#11262e]">Just looking around?</p>
              <p className="mt-0.5 text-xs leading-snug text-[#5b6b72]">
                Open the demo workspace with synthetic data.
              </p>
            </div>
            <button
              type="button"
              onClick={onDemo}
              className="shrink-0 text-xs font-bold text-[#0f8a5f] transition hover:text-[#0f4a38] hover:underline"
            >
              Explore demo
            </button>
          </div>

          <p className="mt-5 text-center text-[13px] text-[#5b6b72]">
            New to LankaExport?{" "}
            <button
              type="button"
              onClick={onRequestAccess}
              className="font-bold text-[#0f8a5f] transition hover:text-[#0f4a38] hover:underline"
            >
              Request access
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}