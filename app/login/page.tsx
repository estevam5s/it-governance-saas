"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Shield, Lock, User, Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from "@/lib/turnstile-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => { loadTurnstile(); }, []);
  // Fill mock credentials automatically for demo
  useEffect(() => {
    setEmail("usuario@usuario.com");
    setPassword("usuario123");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    if (typeof (e as any)?.preventDefault === "function") (e as any).preventDefault();
    const __h = await ensureHuman(); if (!__h.ok) { try { (setError as any)(__h.reason || "Verificação anti-robô falhou."); } catch {} return; }

    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (email === "usuario@usuario.com" && password === "usuario123") {
        router.push("/dashboard");
      } else {
        setError("Credenciais inválidas. Use os dados de demonstração abaixo.");
        setLoading(false);
      }
    }, 700);
  };

  const fillDemo = () => {
    setEmail("usuario@usuario.com");
    setPassword("usuario123");
  };

  return (
    <main className="min-h-screen bg-black flex">
      {/* Left: brand panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 relative overflow-hidden border-r border-white/5 p-12">
        {/* Grid */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id="loginGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,192,0,0.06)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#loginGrid)" />
          <line x1="0" y1="50%" x2="100%" y2="50%" className="grid-line" style={{ animationDelay: "0.5s" }} />
          <line x1="50%" y1="0" x2="50%" y2="100%" className="grid-line" style={{ animationDelay: "1s" }} />
        </svg>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(circle at 50% 50%, rgba(255,192,0,0.06) 0%, transparent 55%)" }}
        />

        {/* Logo */}
        <div className="relative z-10">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#FFC000] flex items-center justify-center">
              <Shield className="text-black" size={20} />
            </div>
            <span className="text-white font-semibold text-lg tracking-tight">
              Gov<span className="text-[#FFC000]">TI</span>
            </span>
          </a>
        </div>

        {/* Headline */}
        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-extralight text-white leading-[1.05] mb-4">
            Bem-vindo de volta<br />
            <span className="text-[#FFC000] italic font-thin">à governança.</span>
          </h1>
          <p className="text-sm text-[#7D7D7D] font-light leading-relaxed">
            Acesse o painel completo de governança de TI da sua organização.
            Ativos, riscos, auditorias e compliance — tudo em um só lugar.
          </p>
        </div>

        {/* Bottom trust */}
        <div className="relative z-10 flex items-center gap-6 text-xs text-[#555]">
          <span className="flex items-center gap-2"><Lock size={12} className="text-[#FFC000]" /> AES-256</span>
          <span className="flex items-center gap-2"><Shield size={12} className="text-[#FFC000]" /> LGPD</span>
          <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-[#FFC000]" /> ISO 27001</span>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden mb-10 flex justify-center">
            <a href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#FFC000] flex items-center justify-center">
                <Shield className="text-black" size={20} />
              </div>
              <span className="text-white font-semibold text-lg tracking-tight">
                Gov<span className="text-[#FFC000]">TI</span>
              </span>
            </a>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-light text-white tracking-tight mb-2">Entrar</h2>
            <p className="text-sm text-[#7D7D7D] font-light">
              Acesse sua conta para continuar.
            </p>
          </div>

          {/* Demo credentials banner */}
          <div className="mb-6 border border-[#FFC000]/20 bg-[#FFC000]/5 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={16} className="text-[#FFC000] flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-[#FFC000] font-medium mb-1 uppercase tracking-wider">Credenciais de demonstração</p>
                <p className="text-xs text-white font-light mb-0.5">
                  <span className="text-[#7D7D7D]">Login:</span> usuario@usuario.com
                </p>
                <p className="text-xs text-white font-light">
                  <span className="text-[#7D7D7D]">Senha:</span> usuario123
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.15em] text-[#7D7D7D] mb-2">
                E-mail
              </label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="login-input pl-11"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.15em] text-[#7D7D7D] mb-2">
                Senha
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="login-input pl-11 pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#555] hover:text-[#FFC000] transition-colors"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-[#7D7D7D] cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#FFC000]" />
                Manter conectado
              </label>
              <a href="#" className="text-[#FFC000] hover:underline">Esqueci a senha</a>
            </div>

            {error && (
              <div className="flex items-start gap-2 border border-red-500/20 bg-red-500/5 p-3">
                <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-red-400">{error}</p>
              </div>
            )}

            {TURNSTILE_SITE_KEY && (
              <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="auto" data-language="pt-br" data-size="flexible" />
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full justify-center disabled:opacity-50"
            >
              {loading ? "Entrando..." : "Entrar no painel"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={fillDemo} className="text-xs text-[#7D7D7D] hover:text-[#FFC000] transition-colors">
              Preencher credenciais de demonstração
            </button>
          </div>

          <p className="mt-8 text-center text-xs text-[#555]">
            Não tem uma conta?{" "}
            <a href="#" className="text-[#FFC000] hover:underline">Solicitar acesso</a>
          </p>
        </div>
      </div>
    </main>
  );
}
