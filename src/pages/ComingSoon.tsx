import { Construction } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'

interface ComingSoonProps {
  feature: string
}

/** Página provisória para os módulos das próximas etapas. */
export default function ComingSoon({ feature }: ComingSoonProps) {
  return (
    <EmptyState
      icon={Construction}
      title={`${feature} em construção`}
      description="Este módulo será liberado nas próximas etapas do projeto."
    />
  )
}
