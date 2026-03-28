import { getPerformanceInfo } from '../../utils/helpers';

/**
 * Renders a performance rating bar with numeric value
 */
const PerformanceRenderer = (props) => {
  const { value } = props;
  if (value == null) return null;

  const info = getPerformanceInfo(value);
  const widthPercent = (value / 5) * 100;

  return (
    <div className="flex items-center gap-2.5 w-full">
      <div className="flex-1 h-2 bg-surface-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${info.barColor} transition-all duration-700`}
          style={{ width: `${widthPercent}%` }}
        />
      </div>
      <span className={`text-xs font-bold ${info.color} shrink-0 min-w-[28px] text-right`}>
        {value}
      </span>
    </div>
  );
};

export default PerformanceRenderer;
