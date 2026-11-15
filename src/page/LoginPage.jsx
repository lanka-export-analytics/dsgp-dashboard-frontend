import { useState } from "react";
import { BarChart3, Mail, Lock, Eye, EyeOff, Check } from "lucide-react";

export default function LoginPage({ onLogin }) {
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

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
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

        </div>
      </main>
    </div>
  );
}