import type { FC } from 'react';
import {
  DomainTunedIcon,
  UnifiedPayerIcon,
  AutonomousWorkflowIcon,
  MeasuredOutcomesIcon,
  TrustGovernanceIcon,
  SecurityFoundationIcon,
} from '../components/sections/product/FeatureCards/IconComponents';

const iconMap: Record<string, FC<{ className?: string }>> = {
  'Domain-Tuned Intelligence': DomainTunedIcon,
  'Unified Payer Data Fabric': UnifiedPayerIcon,
  'Operational AI Workflows': AutonomousWorkflowIcon,
  'Measured Business Outcomes': MeasuredOutcomesIcon,
  'Trust + Governance': TrustGovernanceIcon,
  'Explainable outputs': MeasuredOutcomesIcon,
  'Security-first foundation': SecurityFoundationIcon,
};

export const getIconComponent = (title: string): FC<{ className?: string }> =>
  iconMap[title] ?? DomainTunedIcon;
