import {
  ArrowLeftRight,
  ChartPie,
  FileText,
  LayoutDashboard,
  PiggyBank,
  Tags,
  Target,
  UserRound,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
}

/** Menu de navegação (seção 15.2 da especificação). */
export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/lancamentos', label: 'Lançamentos', icon: ArrowLeftRight },
  { to: '/categorias', label: 'Categorias', icon: Tags },
  { to: '/relatorios', label: 'Relatórios', icon: FileText },
  { to: '/orcamentos', label: 'Orçamentos', icon: ChartPie },
  { to: '/metas', label: 'Metas', icon: Target },
  { to: '/perfil', label: 'Perfil', icon: UserRound },
]

export const BRAND_ICON = PiggyBank

export function findNavItem(pathname: string): NavItem | undefined {
  return NAV_ITEMS.find((item) =>
    item.to === '/' ? pathname === '/' : pathname === item.to || pathname.startsWith(`${item.to}/`),
  )
}
