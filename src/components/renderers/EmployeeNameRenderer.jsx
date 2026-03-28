import { getInitials, getDepartmentColor } from '../../utils/helpers';

/**
 * Renders the employee name with avatar initials
 */
const EmployeeNameRenderer = (props) => {
  const { data } = props;
  if (!data) return null;

  const initials = getInitials(data.firstName, data.lastName);
  const color = getDepartmentColor(data.department);

  return (
    <div className="flex items-center gap-3 py-1">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold shrink-0 ${color.bg} ${color.text}`}
      >
        {initials}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-surface-800 truncate leading-tight">
          {data.firstName} {data.lastName}
        </p>
        <p className="text-[11px] text-surface-400 truncate leading-tight mt-0.5">{data.email}</p>
      </div>
    </div>
  );
};

export default EmployeeNameRenderer;
