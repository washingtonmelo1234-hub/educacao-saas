import {
  Sparkles,
  GitBranch,
  Palette,
  Database,
  KeyRound,
  Cloud,
  Globe,
  CreditCard,
  Mail,
  BarChart3,
  Rocket,
  Shield,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  GitBranch,
  Palette,
  Database,
  KeyRound,
  Cloud,
  Globe,
  CreditCard,
  Mail,
  BarChart3,
  Rocket,
  Shield,
}

type IconProps = {
  name: string
  className?: string
}

export function Icon({ name, className }: IconProps) {
  const Comp = iconMap[name] ?? Rocket
  return <Comp className={className} aria-hidden="true" />
}
