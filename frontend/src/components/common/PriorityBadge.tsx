import React from 'react';
import { Signal, SignalHigh, SignalMedium, SignalLow, AlertCircle } from 'lucide-react';

interface PriorityBadgeProps {
  priority: string;
  showText?: boolean;
  size?: 'sm' | 'md';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({
  priority,
  showText = true,
  size = 'md',
}) => {
  const getStyle = () => {
    switch (priority?.toLowerCase()) {
      case 'urgent':
        return {
          icon: <AlertCircle className="w-3.5 h-3.5 text-rose-600" />,
          text: 'Urgent',
          textColor: 'text-rose-600 font-semibold',
        };
      case 'high':
        return {
          icon: <SignalHigh className="w-3.5 h-3.5 text-rose-500" />,
          text: 'High',
          textColor: 'text-rose-500 font-medium',
        };
      case 'medium':
        return {
          icon: <SignalMedium className="w-3.5 h-3.5 text-amber-500" />,
          text: 'Medium',
          textColor: 'text-amber-600 dark:text-amber-400 font-medium',
        };
      case 'low':
        return {
          icon: <SignalLow className="w-3.5 h-3.5 text-slate-400" />,
          text: 'Low',
          textColor: 'text-slate-500 font-normal',
        };
      default:
        return {
          icon: <Signal className="w-3.5 h-3.5 text-slate-300" />,
          text: 'No Priority',
          textColor: 'text-slate-400 font-normal',
        };
    }
  };

  const style = getStyle();

  return (
    <div className={`inline-flex items-center gap-1.5 ${size === 'sm' ? 'text-xs' : 'text-xs'}`}>
      {style.icon}
      {showText && <span className={style.textColor}>{style.text}</span>}
    </div>
  );
};
