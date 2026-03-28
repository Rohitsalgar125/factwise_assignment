/**
 * Renders skills as styled pills
 */
const SkillsRenderer = (props) => {
  const { value } = props;
  if (!value || !Array.isArray(value)) return null;

  return (
    <div className="flex items-center gap-1 flex-wrap py-1">
      {value.slice(0, 3).map((skill, i) => (
        <span
          key={i}
          className="inline-block px-2 py-0.5 bg-surface-100 text-surface-600 text-[10px] font-medium rounded-md leading-tight"
        >
          {skill}
        </span>
      ))}
    </div>
  );
};

export default SkillsRenderer;
