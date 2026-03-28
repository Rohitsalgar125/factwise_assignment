/**
 * Format a number as USD currency
 */
export const formatCurrency = (value) => {
  if (value == null) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

/**
 * Format a date string into a readable format
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Get initials from first and last name
 */
export const getInitials = (firstName, lastName) => {
  return `${(firstName || '')[0] || ''}${(lastName || '')[0] || ''}`.toUpperCase();
};

/**
 * Get a deterministic color based on department
 */
const DEPARTMENT_COLORS = {
  Engineering: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', hex: '#3b82f6' },
  Marketing: { bg: 'bg-purple-100', text: 'text-purple-700', dot: 'bg-purple-500', hex: '#8b5cf6' },
  Sales: { bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500', hex: '#10b981' },
  HR: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500', hex: '#f59e0b' },
  Finance: { bg: 'bg-rose-100', text: 'text-rose-700', dot: 'bg-rose-500', hex: '#f43f5e' },
};

export const getDepartmentColor = (department) => {
  return DEPARTMENT_COLORS[department] || { bg: 'bg-gray-100', text: 'text-gray-700', dot: 'bg-gray-500', hex: '#6b7280' };
};

/**
 * Get performance rating label and color
 */
export const getPerformanceInfo = (rating) => {
  if (rating >= 4.5) return { label: 'Excellent', color: 'text-emerald-600', bg: 'bg-emerald-50', barColor: 'bg-emerald-500' };
  if (rating >= 4.0) return { label: 'Good', color: 'text-blue-600', bg: 'bg-blue-50', barColor: 'bg-blue-500' };
  if (rating >= 3.5) return { label: 'Average', color: 'text-amber-600', bg: 'bg-amber-50', barColor: 'bg-amber-500' };
  return { label: 'Needs Improvement', color: 'text-red-600', bg: 'bg-red-50', barColor: 'bg-red-500' };
};

/**
 * Compute dashboard stats from employee data
 */
export const computeStats = (employees) => {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.isActive).length;
  const avgSalary = employees.reduce((sum, e) => sum + e.salary, 0) / totalEmployees;
  const avgPerformance = employees.reduce((sum, e) => sum + e.performanceRating, 0) / totalEmployees;
  const totalProjects = employees.reduce((sum, e) => sum + e.projectsCompleted, 0);

  const departments = {};
  employees.forEach((e) => {
    if (!departments[e.department]) {
      departments[e.department] = { count: 0, totalSalary: 0 };
    }
    departments[e.department].count++;
    departments[e.department].totalSalary += e.salary;
  });

  const departmentBreakdown = Object.entries(departments).map(([name, data]) => ({
    name,
    count: data.count,
    avgSalary: Math.round(data.totalSalary / data.count),
    percentage: Math.round((data.count / totalEmployees) * 100),
  }));

  const locations = [...new Set(employees.map((e) => e.location))];

  return {
    totalEmployees,
    activeEmployees,
    avgSalary: Math.round(avgSalary),
    avgPerformance: avgPerformance.toFixed(1),
    totalProjects,
    departmentBreakdown,
    locations,
  };
};
