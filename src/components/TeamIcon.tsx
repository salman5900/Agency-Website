import { Crown, Handshake, Megaphone, ShieldCheck, Wallet, type LucideIcon } from 'lucide-react';
import type { TeamIconKey } from '../data/agency';

const TEAM_ICONS: Record<TeamIconKey, LucideIcon> = {
  crown: Crown,
  handshake: Handshake,
  'shield-check': ShieldCheck,
  megaphone: Megaphone,
  wallet: Wallet,
};

interface TeamIconProps {
  iconKey: TeamIconKey;
  className?: string;
  strokeWidth?: number;
}

export function TeamIcon({ iconKey, className, strokeWidth = 1.75 }: TeamIconProps) {
  const Icon = TEAM_ICONS[iconKey];
  return <Icon aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
