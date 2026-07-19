"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Lock, User, Mail, Building2, Eye, EyeOff, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export default function CadastroPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", company: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (form.email && form.password && form.name && form.company) {
        router.push("/dashboard");
      } else {
        setError("Preencha todos os campos para continuar.");
        setLoading(false);
      }
    }, 700);
  };

  return (
    <main className="min-h-screen bg-black flex">
      {/* Left: brand panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 relative overflow-hidden border-r border-white/5 p-12">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <pattern id="cadGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,192,0,0.06)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cadGrid)" />
          <line x1="0" y1="50%" x2="100%" y2="50%" className="grid-line" style={{ animationDelay: "0.5s" }} />
          <line x1="50%" y1="0" x2="50%" y2="100%" className="grid-line" style={{ animationDelay: "1s" }} />
        </svg>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 50%, rgba(255,192,0,0.06) 0%, transparent 55%)" }} />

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

        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-extralight text-white leading-[1.05] mb-4">
            Comece a governar<br />
            <span className="text-[#FFC000] italic font-thin">em minutos.</span>
          </h1>
          <p className="text-sm text-[#7D7D7D] font-light leading-relaxed">
            14 dias grátis. Sem cartão de crédito. Configure sua primeira política
            e importe seus ativos ainda hoje.
          </p>

          <div className="mt-8 space-y-3">
            {["Ativos e inventário ilimitados no trial", "Onboarding assistido pela nossa equipe", "Cancele quando quiser, sem multa"].map((b) => (
              <div key={b} className="flex items-center gap-2.5 text-xs text-[#7D7D7D]">
                <CheckCircle2 size={14} className="text-[#FFC000]" />
                {b}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-xs text-[#555]">
          <span className="flex items-center gap-2"><Lock size={12} className="text-[#FFC000]" /> AES-256</span>
          <span className="flex items-center gap-2"><Shield size={12} className="text-[#FFC000]" /> LGPD</span>
          <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-[#FFC000]" /> ISO 27001</span>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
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
            <h2 className="text-2xl font-light text-white tracking-tight mb-2">Criar conta</h2>
            <p className="text-sm text-[#7D7D7D] font-light">
              Teste grátis por 14 dias. Sem cartão.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-[#7D7D7D] mb-2">Nome</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]" />
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Seu nome"
                    className="login-input pl-11"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-[#7D7D7D] mb-2">Empresa</label>
                <div className="relative">
                  <Building2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]" />
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Sua empresa"
                    className="login-input pl-11"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.15em] text-[#7D7D7D] mb-2">E-mail corporativo</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="voce@empresa.com"
                  className="login-input pl-11"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.15em] text-[#7D7D7D] mb-2">Senha</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Mínimo 8 caracteres"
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

            <label className="flex items-start gap-2.5 text-xs text-[#7D7D7D] cursor-pointer pt-1">
              <input type="checkbox" required className="accent-[#FFC000] mt-0.5" />
              <span>Concordo com os <a href="/termos" className="text-[#FFC000] hover:underline">Termos de Uso</a> e a <a href="/privacidade" className="text-[#FFC000] hover:underline">Política de Privacidade</a>.</span>
            </label>

            {error && (
              <div className="flex items-start gap-2 border border-red-500/20 bg-red-500/5 p-3">
                <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-red-400">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full justify-center disabled:opacity-50"
            >
              {loading ? "Criando conta..." : "Criar conta grátis"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#555]">
            Já tem uma conta?{" "}
            <a href="/login" className="text-[#FFC000] hover:underline">Entrar</a>
          </p>
        </div>
      </div>
    </main>
  );
}
