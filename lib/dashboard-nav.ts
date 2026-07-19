import {
  LayoutDashboard,
  Boxes,
  HardDrive,
  Monitor,
  KeySquare,
  FileText,
  GitBranch,
  BookOpen,
  Library,
  ShieldAlert,
  Grid3x3,
  ShieldCheck,
  ClipboardCheck,
  BadgeCheck,
  BarChart3,
  FileBarChart,
  FileSpreadsheet,
  AlertCircle,
  Bug,
  CalendarClock,
  KeyRound,
  Users,
  UserCog,
  Truck,
  FileSignature,
  Gauge,
  Bell,
  Workflow,
  Bot,
  ScrollText,
  History,
  Activity,
  Cpu,
  Settings,
  Plug,
  DatabaseBackup,
  Lock,
  Shield,
  Siren,
  Download,
  UsersRound,
  Building2,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const navSections: NavSection[] = [
  {
    title: "Visão Geral",
    items: [
      { label: "Dashboard Executivo", href: "/dashboard", icon: LayoutDashboard },
      { label: "Monitoramento Operacional", href: "/dashboard/monitoramento", icon: Activity },
      { label: "Indicadores (KPIs)", href: "/dashboard/indicadores", icon: BarChart3 },
      { label: "Centro de Alertas", href: "/dashboard/alertas", icon: Siren, badge: "5" },
      { label: "Central de Notificações", href: "/dashboard/notificacoes", icon: Bell, badge: "12" },
    ],
  },
  {
    title: "Ativos & Inventário",
    items: [
      { label: "Gestão de Ativos", href: "/dashboard/ativos", icon: Boxes, badge: "1248" },
      { label: "Inventário de Hardware", href: "/dashboard/inventario", icon: HardDrive },
      { label: "Inventário de Software", href: "/dashboard/software", icon: Monitor },
      { label: "Gestão de Licenças", href: "/dashboard/licencas", icon: KeySquare },
    ],
  },
  {
    title: "Governança & Documentação",
    items: [
      { label: "Políticas Corporativas", href: "/dashboard/politicas", icon: FileText },
      { label: "Versionamento de Políticas", href: "/dashboard/versoes-politicas", icon: GitBranch },
      { label: "Gestão de Documentação", href: "/dashboard/documentacao", icon: BookOpen },
      { label: "Base de Conhecimento", href: "/dashboard/base-conhecimento", icon: Library },
    ],
  },
  {
    title: "Riscos, Auditoria & Compliance",
    items: [
      { label: "Gestão de Riscos", href: "/dashboard/riscos", icon: ShieldAlert, badge: "12" },
      { label: "Matriz de Riscos", href: "/dashboard/matriz-riscos", icon: Grid3x3 },
      { label: "Planos de Mitigação", href: "/dashboard/mitigacao", icon: ShieldCheck },
      { label: "Auditorias Internas", href: "/dashboard/auditorias-internas", icon: ClipboardCheck },
      { label: "Auditorias Externas", href: "/dashboard/auditorias-externas", icon: FileSignature },
      { label: "Dashboard de Conformidade", href: "/dashboard/conformidade", icon: BadgeCheck, badge: "94%" },
    ],
  },
  {
    title: "Relatórios",
    items: [
      { label: "Relatórios Gerenciais", href: "/dashboard/relatorios", icon: FileBarChart },
      { label: "Relatórios Personalizados", href: "/dashboard/relatorios-personalizados", icon: FileSpreadsheet },
      { label: "Exportação de Relatórios", href: "/dashboard/exportacao", icon: Download },
    ],
  },
  {
    title: "Operação de TI",
    items: [
      { label: "Gestão de Incidentes", href: "/dashboard/incidentes", icon: AlertCircle, badge: "3" },
      { label: "Gestão de Problemas", href: "/dashboard/problemas", icon: Bug },
      { label: "Gestão de Mudanças", href: "/dashboard/mudancas", icon: GitBranch },
      { label: "Calendário de Mudanças", href: "/dashboard/calendario-mudancas", icon: CalendarClock },
    ],
  },
  {
    title: "Acessos & Usuários",
    items: [
      { label: "Gestão de Acessos", href: "/dashboard/acessos", icon: KeyRound },
      { label: "Perfis e Permissões", href: "/dashboard/permissoes", icon: UserCog },
      { label: "Gestão de Usuários", href: "/dashboard/usuarios", icon: Users },
      { label: "Gestão de Equipes", href: "/dashboard/equipes", icon: UsersRound },
      { label: "Gestão de Unidades", href: "/dashboard/unidades", icon: Building2 },
    ],
  },
  {
    title: "Fornecedores & Contratos",
    items: [
      { label: "Gestão de Fornecedores", href: "/dashboard/fornecedores", icon: Truck },
      { label: "Gestão de Contratos", href: "/dashboard/contratos", icon: FileSignature },
      { label: "Gestão de SLAs", href: "/dashboard/slas", icon: Gauge },
    ],
  },
  {
    title: "Automação & Logs",
    items: [
      { label: "Fluxos de Aprovação", href: "/dashboard/aprovacoes", icon: Workflow },
      { label: "Automações", href: "/dashboard/automacoes", icon: Bot },
      { label: "Logs de Auditoria", href: "/dashboard/logs", icon: ScrollText },
      { label: "Histórico de Atividades", href: "/dashboard/historico", icon: History },
    ],
  },
  {
    title: "Sistema & Segurança",
    items: [
      { label: "Segurança da Informação", href: "/dashboard/seguranca", icon: Lock },
      { label: "Painel Administrativo", href: "/dashboard/admin", icon: Shield },
      { label: "Integrações", href: "/dashboard/integracoes", icon: Plug },
      { label: "Backup e Recuperação", href: "/dashboard/backup", icon: DatabaseBackup },
      { label: "Configurações da Plataforma", href: "/dashboard/configuracoes", icon: Settings },
      { label: "Preferências do Sistema", href: "/dashboard/preferencias", icon: SlidersHorizontal },
    ],
  },
];
