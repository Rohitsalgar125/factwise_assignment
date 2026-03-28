import { getDepartmentColor } from '../../utils/helpers';

/**
 * Renders a department badge with a colored dot
 */
const DepartmentRenderer = (props) => {
  const { value } = props;
  if (!value) return null;

  const color = getDepartmentColor(value);

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${color.bg} ${color.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${color.dot}`} />
      {value}
    </span>
  );
};

export default DepartmentRenderer;
