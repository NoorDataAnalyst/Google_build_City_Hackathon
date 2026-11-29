import React from 'react';
import { CheckCircle2, Clock, Eye, Lock, XCircle } from 'lucide-react';
import { ApplicationStatus } from '../../types/research';

interface StatusIndicatorProps {
  status: ApplicationStatus | 'Open' | 'Closed';
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status }) => {
  switch (status) {
    case ApplicationStatus.ACCEPTED:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          Accepted
        </span>
      );
    case ApplicationStatus.UNDER_REVIEW:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 whitespace-nowrap shrink-0">
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          Under Review
        </span>
      );
    case ApplicationStatus.REJECTED:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 whitespace-nowrap shrink-0">
          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
          Rejected
        </span>
      );
    case ApplicationStatus.PENDING:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 whitespace-nowrap shrink-0">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          Pending
        </span>
      );
    case 'Open':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          Open for Applications
        </span>
      );
    case 'Closed':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          Closed
        </span>
      );
  }
};
