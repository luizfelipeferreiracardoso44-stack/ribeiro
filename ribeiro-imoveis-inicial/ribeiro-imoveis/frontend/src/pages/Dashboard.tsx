import { ArrowUpRight, Building2, CalendarClock, ClipboardCheck, FileText, Plus, CircleAlert } from "lucide-react";

const shortcuts = [
  { label: "Cadastrar imóvel", detail: "Adicionar um imóvel ao portfólio", icon: Building2, path: "/imoveis" },
  { label: "Novo cliente", detail: "Cadastrar proprietário ou interessado", icon: Plus, path: "/clientes" },
  { label: "Acompanhar locações", detail: "Abrir processos em andamento", icon: ClipboardCheck, path: "/processos" },
  { label: "Ver agenda", detail: "Consultar visitas e compromissos", icon: CalendarClock, path: "/agendamentos" },
];

export default function Dashboard() {
  return (
    <div className="page-stack">
      <section className="page-heading">
        <div><div className="eyebrow">PAINEL DE CONTROLE</div><h1>Visão geral</h1><p>Acompanhe a operação da Ribeiro Imóveis em um só lugar.</p></div>
        <div className="date-chip">Ambiente de desenvolvimento</div>
      </section>

      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="welcome-kicker">RIBEIRO IMÓVEIS · GESTÃO</span>
          <h2>Gestão clara.<br /><em>Decisões melhores.</em></h2>
          <p>O ambiente está preparado. Conforme os módulos forem conectados ao banco de dados, os indicadores aparecerão aqui.</p>
        </div>
        <div className="welcome-art" aria-hidden="true"><div className="art-ring ring-one" /><div className="art-ring ring-two" /><Building2 size={82} strokeWidth={0.8} /></div>
      </section>

      <section className="section-block">
        <div className="section-heading"><div><h2>Indicadores operacionais</h2><p>Os números serão exibidos após a conexão dos módulos à base real.</p></div><span className="live-tag"><i /> SEM DADOS DE PRODUÇÃO</span></div>
        <div className="metrics-grid">
          {[
            { label: "Imóveis cadastrados", icon: Building2 },
            { label: "Contratos ativos", icon: FileText },
            { label: "Locações em andamento", icon: ClipboardCheck },
            { label: "Próximos agendamentos", icon: CalendarClock },
          ].map(({ label, icon: Icon }) => <div className="metric-card" key={label}><div className="metric-top"><span>{label}</span><Icon size={18} /></div><div className="metric-empty">—</div><span className="metric-note">Aguardando dados reais</span></div>)}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading"><div><h2>Acesso rápido</h2><p>Atalhos para as áreas principais do sistema.</p></div></div>
        <div className="shortcuts-grid">
          {shortcuts.map(({ label, detail, icon: Icon, path }) => <a href={path} className="shortcut-card" key={label}><div className="shortcut-icon"><Icon size={19} /></div><div><strong>{label}</strong><span>{detail}</span></div><ArrowUpRight size={17} className="shortcut-arrow" /></a>)}
        </div>
      </section>
      <div className="notice-panel"><CircleAlert size={18} /><div><strong>Importante: sistema em construção</strong><p>Esta primeira versão contém a estrutura visual e a navegação. Não há dados empresariais fictícios. Cadastros, autenticação, permissões e persistência serão entregues nas próximas etapas.</p></div></div>
    </div>
  );
}
