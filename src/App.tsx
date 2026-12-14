import React, { useState } from "react";
import {
  Activity, ArrowRight, BatteryCharging, Building2, Calculator,
  CheckCircle2, Cpu, FileCheck2, MapPin, PhoneCall, ShieldCheck, Sun, Zap
} from "lucide-react";

const fmtBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const SOLUTIONS = [
  {
    icon: Sun,
    tag: "Geração Distribuída & Minigeração",
    title: "Usinas Fotovoltaicas Industriais",
    desc: "Projetos Turn-Key em média e alta tensão (Grupo A e Grupo B), com estudos de fluxo de potência, seletividade e homologação junto à concessionária.",
    specs: ["Subestações até 34,5 kV", "Monitoramento SCADA 24/7", "Engenharia executiva e ART"],
  },
  {
    icon: BatteryCharging,
    tag: "Armazenamento BESS & Peak Shaving",
    title: "Sistemas Híbridos & Backup Crítico",
    desc: "Bancos de baterias LFP de alta ciclagem integrados a inversores híbridos para corte de demanda na ponta, arbitragem tarifária e continuidade operacional (EPS).",
    specs: ["Transição UPS < 10 ms", "Gerenciamento térmico BMS", "Redução de multa por ultrapassagem"],
  },
  {
    icon: Cpu,
    tag: "Controle & Eficiência",
    title: "Automação & Correção de Fator de Potência",
    desc: "Bancos automáticos de capacitores, filtros de harmônicas e retrofitting de acionamentos (Soft-Starters e Inversores de Frequência) para plantas fabris.",
    specs: ["Eliminação de reativos excedentes", "Análise de qualidade (PRODIST Mod. 8)", "Telemetria Modbus / MQTT"],
  },
];

const CASES = [
  {
    client: "Agroindústria de Grãos — Norte do Paraná",
    power: "420 kWp + 300 kWh BESS",
    saving: "R$ 38.400 / mês",
    payback: "3,4 anos",
    summary: "Operação híbrida para atendimento de secadores e eliminação de picos de demanda no horário de ponta (18h–21h).",
  },
  {
    client: "Complexo Hospitalar Regional",
    power: "260 kWp + Backup EPS Crítico",
    saving: "R$ 24.900 / mês",
    payback: "3,1 anos",
    summary: "Redundância energética para centro cirúrgico e UTI com comutação instantânea e redução de 78% na fatura de energia.",
  },
  {
    client: "Metalúrgica & Usinagem Pesada",
    power: "550 kWp + Banco Capacitores 250 kvar",
    saving: "R$ 49.200 / mês",
    payback: "2,9 anos",
    summary: "Mitigação de afundamentos de tensão na partida de compressores e zeramento de multas por baixo fator de potência.",
  },
];

export default function App() {
  const [monthlyBill, setMonthlyBill] = useState<number>(18500);
  const [tariffGroup, setTariffGroup] = useState<"grupo_a" | "grupo_b">("grupo_a");
  const [includeBess, setIncludeBess] = useState<boolean>(true);
  const [leadName, setLeadName] = useState("");
  const [leadCompany, setLeadCompany] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const reductionFactor = tariffGroup === "grupo_a" ? (includeBess ? 0.84 : 0.72) : includeBess ? 0.88 : 0.82;
  const monthlySavings = monthlyBill * reductionFactor;
  const annualSavings = monthlySavings * 12;
  const estimatedKwp = Math.round((monthlyBill / (tariffGroup === "grupo_a" ? 0.78 : 0.92)) / 125);
  const estimatedCapex = estimatedKwp * 3450 + (includeBess ? estimatedKwp * 1650 : 0);
  const paybackYears = estimatedCapex / Math.max(1, annualSavings);

  function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!leadName || !leadCompany || !leadEmail) return;
    setLeadSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#E9EEF4] text-slate-800">
      <header className="bg-[#162B3A] text-white border-b border-[#243F52] sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-600/25 border border-teal-400/30 text-teal-300"><Zap className="w-5 h-5"/></div>
            <div>
              <span className="font-bold text-base tracking-tight block leading-none">GridTech Engenharia</span>
              <span className="text-[11px] text-slate-300">Energia Solar, BESS & Infraestrutura Elétrica</span>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-200">
            <a href="#solucoes" className="hover:text-teal-300 transition">Soluções</a>
            <a href="#simulador" className="hover:text-teal-300 transition">Simulador B2B</a>
            <a href="#cases" className="hover:text-teal-300 transition">Cases Técnicos</a>
            <a href="#metodologia" className="hover:text-teal-300 transition">Engenharia</a>
          </nav>
          <a href="#contato" className="inline-flex items-center gap-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold px-4 py-2.5 transition shadow-sm">
            <PhoneCall className="w-3.5 h-3.5"/> Diagnóstico Técnico
          </a>
        </div>
      </header>

      <section className="bg-[#162B3A] text-white border-b border-[#243F52]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-200 text-xs font-medium">
              <ShieldCheck className="w-3.5 h-3.5"/> Engenharia Elétrica de Alta Performance • Sul & Sudeste
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Autonomia energética e redução de demanda para indústrias e grandes consumidores.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Projetamos, homologamos e comissionamos usinas fotovoltaicas híbridas com armazenamento em baterias LFP, garantindo previsibilidade de custos e continuidade operacional.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#simulador" className="inline-flex items-center gap-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-5 py-3 transition shadow-sm">
                Simular Viabilidade Financeira <ArrowRight className="w-4 h-4"/>
              </a>
              <a href="#cases" className="inline-flex items-center gap-2 rounded-lg bg-[#0F1F2B] hover:bg-[#1C3547] border border-[#2C4A5E] text-slate-200 text-sm font-medium px-5 py-3 transition">
                Ver Projetos Implantados
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#0F1F2B] border border-[#2C4A5E] p-5">
              <span className="text-xs text-slate-400 uppercase font-semibold">Potência Comissionada</span>
              <p className="mt-2 text-3xl font-bold text-teal-300 tabular-nums">18,4 MWp</p>
              <span className="text-xs text-slate-400 mt-1 block">Em plantas industriais e agro</span>
            </div>
            <div className="rounded-xl bg-[#0F1F2B] border border-[#2C4A5E] p-5">
              <span className="text-xs text-slate-400 uppercase font-semibold">Armazenamento BESS</span>
              <p className="mt-2 text-3xl font-bold text-white tabular-nums">6,2 MWh</p>
              <span className="text-xs text-slate-400 mt-1 block">Sistemas híbridos LFP ativos</span>
            </div>
            <div className="rounded-xl bg-[#0F1F2B] border border-[#2C4A5E] p-5">
              <span className="text-xs text-slate-400 uppercase font-semibold">Redução Média Ponta</span>
              <p className="mt-2 text-3xl font-bold text-emerald-400 tabular-nums">-82%</p>
              <span className="text-xs text-slate-400 mt-1 block">Corte de demanda e encargos</span>
            </div>
            <div className="rounded-xl bg-[#0F1F2B] border border-[#2C4A5E] p-5">
              <span className="text-xs text-slate-400 uppercase font-semibold">Disponibilidade</span>
              <p className="mt-2 text-3xl font-bold text-white tabular-nums">99,8%</p>
              <span className="text-xs text-slate-400 mt-1 block">SLA de operação e telemetria</span>
            </div>
          </div>
        </div>
      </section>

      <section id="solucoes" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-800">Portfólio Técnico</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">Soluções integradas de geração, armazenamento e qualidade de energia</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOLUTIONS.map((sol, idx) => {
            const Icon = sol.icon;
            return (
              <div key={idx} className="rounded-xl bg-[#FAFBFD] border border-slate-300/80 p-6 shadow-sm flex flex-col justify-between hover:border-teal-600/60 transition">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-800"><Icon className="w-5 h-5"/></span>
                    <span className="text-[11px] font-semibold text-slate-500">{sol.tag}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{sol.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{sol.desc}</p>
                </div>
                <ul className="mt-5 pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-700">
                  {sol.specs.map((sp, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0"/><span>{sp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section id="simulador" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-2xl bg-[#FAFBFD] border border-slate-300/90 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 pb-5 border-b border-slate-200">
            <div className="p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-800"><Calculator className="w-5 h-5"/></div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">Simulador Preliminar de Viabilidade & Payback (B2B)</h2>
              <p className="text-xs text-slate-500">Dimensionamento estimativo com base na fatura média mensal e arquitetura do sistema</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-2">
                  <span>Fatura Mensal Média de Energia</span>
                  <span className="text-teal-800 font-bold text-sm tabular-nums">{fmtBRL(monthlyBill)}</span>
                </div>
                <input type="range" min={3000} max={120000} step={500} value={monthlyBill} onChange={(e) => setMonthlyBill(Number(e.target.value))} className="w-full accent-teal-700 cursor-pointer" />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>R$ 3.000/mês</span><span>R$ 60.000/mês</span><span>R$ 120.000/mês</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1.5">Enquadramento Tarifário</label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[#E9EEF4] border border-slate-300">
                    <button type="button" onClick={() => setTariffGroup("grupo_a")} className={`py-2 rounded-md font-semibold transition ${tariffGroup === "grupo_a" ? "bg-[#162B3A] text-white" : "text-slate-600"}`}>Grupo A (MT)</button>
                    <button type="button" onClick={() => setTariffGroup("grupo_b")} className={`py-2 rounded-md font-semibold transition ${tariffGroup === "grupo_b" ? "bg-[#162B3A] text-white" : "text-slate-600"}`}>Grupo B (BT)</button>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1.5">Armazenamento BESS</label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-[#E9EEF4] border border-slate-300">
                    <button type="button" onClick={() => setIncludeBess(true)} className={`py-2 rounded-md font-semibold transition ${includeBess ? "bg-teal-700 text-white" : "text-slate-600"}`}>Híbrido (BESS)</button>
                    <button type="button" onClick={() => setIncludeBess(false)} className={`py-2 rounded-md font-semibold transition ${!includeBess ? "bg-teal-700 text-white" : "text-slate-600"}`}>On-Grid</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white border border-slate-200 p-4">
                <span className="text-[11px] font-semibold uppercase text-slate-500">Economia Anual Estimada</span>
                <p className="mt-1.5 text-2xl font-bold text-emerald-700 tabular-nums">{fmtBRL(annualSavings)}</p>
                <span className="text-[11px] text-slate-500">~{fmtBRL(monthlySavings)} / mês</span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-4">
                <span className="text-[11px] font-semibold uppercase text-slate-500">Payback Estimado</span>
                <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">{paybackYears.toFixed(1).replace(".", ",")} anos</p>
                <span className="text-[11px] text-slate-500">TIR média ~28% a.a.</span>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-4">
                <span className="text-[11px] font-semibold uppercase text-slate-500">Planta Sugerida</span>
                <p className="mt-1.5 text-2xl font-bold text-teal-800 tabular-nums">{estimatedKwp} kWp</p>
                <span className="text-[11px] text-slate-500">{includeBess ? `+ ${Math.round(estimatedKwp * 1.5)} kWh LFP` : "Injeção compensada"}</span>
              </div>
              <div className="rounded-xl bg-[#162B3A] text-white p-4">
                <span className="text-[11px] font-semibold uppercase text-slate-300">CAPEX Referencial</span>
                <p className="mt-1.5 text-2xl font-bold text-teal-300 tabular-nums">{fmtBRL(estimatedCapex)}</p>
                <span className="text-[11px] text-slate-300">Turn-Key homologado</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cases" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-800">Resultados Comprovados</span>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">Projetos comissionados em operação</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CASES.map((c, i) => (
            <div key={i} className="rounded-xl bg-[#FAFBFD] border border-slate-300/80 p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800"><Building2 className="w-4 h-4"/><span>{c.client}</span></div>
              <p className="text-base font-bold text-slate-900">{c.power}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{c.summary}</p>
              <div className="pt-3 border-t border-slate-200 flex justify-between text-xs">
                <div><span className="text-slate-500 block">Economia</span><strong className="text-emerald-700">{c.saving}</strong></div>
                <div className="text-right"><span className="text-slate-500 block">Retorno</span><strong className="text-slate-900">{c.payback}</strong></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="metodologia" className="bg-[#162B3A] text-white border-t border-[#243F52]">
        <div id="contato" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-300">Rigor de Engenharia</span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold">Do estudo de curto-circuito ao comissionamento assistido</h2>
            </div>
            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex gap-3.5 p-4 rounded-xl bg-[#0F1F2B] border border-[#2C4A5E]">
                <Activity className="w-5 h-5 text-teal-300 shrink-0 mt-0.5"/>
                <div>
                  <strong className="text-white text-sm block">1. Diagnóstico Energético & Perfil de Carga</strong>
                  <p className="mt-1">Análise de memória de massa (15 min), curva de demanda e transitórios de partida de motores.</p>
                </div>
              </div>
              <div className="flex gap-3.5 p-4 rounded-xl bg-[#0F1F2B] border border-[#2C4A5E]">
                <FileCheck2 className="w-5 h-5 text-teal-300 shrink-0 mt-0.5"/>
                <div>
                  <strong className="text-white text-sm block">2. Engenharia Executiva & Parecer de Acesso</strong>
                  <p className="mt-1">Diagramas unifilares, estudo de proteção/seletividade e aprovação junto à distribuidora.</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-2">
              <MapPin className="w-4 h-4 text-teal-300"/><span>Base Operacional: Maringá — PR • Atendimento técnico em todo o Brasil</span>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#FAFBFD] text-slate-800 p-6 sm:p-8 shadow-lg">
              <h3 className="text-lg font-bold text-slate-900">Solicitar Estudo de Viabilidade Técnica</h3>
              <p className="text-xs text-slate-500 mt-1">Nossa equipe de engenharia analisa sua fatura e retorna com o pré-projeto em até 24h úteis.</p>
              {leadSubmitted ? (
                <div className="mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-bold text-sm"><CheckCircle2 className="w-5 h-5 text-emerald-700"/> Solicitação registrada com sucesso!</div>
                  <p>Recebemos os dados de <strong>{leadCompany}</strong> ({leadName}). Um engenheiro especialista entrará em contato pelo e-mail <strong>{leadEmail}</strong>.</p>
                  <button type="button" onClick={() => { setLeadSubmitted(false); setLeadName(""); setLeadCompany(""); setLeadEmail(""); }} className="mt-2 inline-block text-teal-800 font-semibold underline">Enviar outra solicitação</button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="mt-5 space-y-3.5 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Nome do Responsável</label>
                    <input type="text" required placeholder="Ex: Eng. Carlos Mendes" value={leadName} onChange={(e) => setLeadName(e.target.value)} className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900" />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Empresa / Planta Industrial</label>
                    <input type="text" required placeholder="Ex: Indústria Metalúrgica Sul Ltda" value={leadCompany} onChange={(e) => setLeadCompany(e.target.value)} className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900" />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">E-mail Corporativo</label>
                    <input type="email" required placeholder="carlos@empresa.com.br" value={leadEmail} onChange={(e) => setLeadEmail(e.target.value)} className="w-full rounded-lg bg-white border border-slate-300 px-3.5 py-2.5 text-slate-900" />
                  </div>
                  <button type="submit" className="w-full rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold py-3 text-sm transition shadow-sm">Solicitar Proposta de Engenharia</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
