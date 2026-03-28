import { formatCurrency } from '../utils/helpers';

const STAT_CONFIG = [
  {
    key: 'totalEmployees',
    label: 'Total Employees',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    gradient: 'from-blue-500 to-blue-600',
    bgAccent: 'bg-blue-50',
    textAccent: 'text-blue-600',
    format: (v) => v,
  },
  {
    key: 'activeEmployees',
    label: 'Active Members',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradient: 'from-emerald-500 to-emerald-600',
    bgAccent: 'bg-emerald-50',
    textAccent: 'text-emerald-600',
    format: (v) => v,
  },
  {
    key: 'avgSalary',
    label: 'Average Salary',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradient: 'from-violet-500 to-violet-600',
    bgAccent: 'bg-violet-50',
    textAccent: 'text-violet-600',
    format: (v) => formatCurrency(v),
  },
  {
    key: 'avgPerformance',
    label: 'Avg. Performance',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    gradient: 'from-amber-500 to-orange-500',
    bgAccent: 'bg-amber-50',
    textAccent: 'text-amber-600',
    format: (v) => `${v} / 5.0`,
  },
  {
    key: 'totalProjects',
    label: 'Projects Completed',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    ),
    gradient: 'from-rose-500 to-pink-500',
    bgAccent: 'bg-rose-50',
    textAccent: 'text-rose-600',
    format: (v) => v,
  },
];

const StatsCards = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {STAT_CONFIG.map((stat, index) => (
        <div
          key={stat.key}
          className="animate-fade-in-up bg-white rounded-2xl border border-surface-100 p-5 hover:shadow-lg hover:shadow-surface-200/50 hover:-translate-y-0.5 transition-all duration-300 group"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${stat.bgAccent} ${stat.textAccent} group-hover:scale-110 transition-transform duration-300`}>
              {stat.icon}
            </span>
            <div className={`w-8 h-1 rounded-full bg-gradient-to-r ${stat.gradient} opacity-60`} />
          </div>
          <p className="text-2xl font-bold text-surface-900 tracking-tight">
            {stat.format(stats[stat.key])}
          </p>
          <p className="text-xs font-medium text-surface-400 mt-1 uppercase tracking-wider">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
