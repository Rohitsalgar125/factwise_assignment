/**
 * Renders a status badge (Active/Inactive)
 */
const StatusRenderer = (props) => {
  const { value } = props;

  const isActive = value === true;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
        isActive
          ? 'bg-emerald-50 text-emerald-700'
          : 'bg-red-50 text-red-600'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isActive ? 'bg-emerald-500 animate-pulse' : 'bg-red-400'
        }`}
      />
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
};

export default StatusRenderer;
