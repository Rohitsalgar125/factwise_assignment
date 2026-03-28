import { useState, useMemo, useCallback } from 'react';

import Header from './components/Header';
import StatsCards from './components/StatsCards';
import EmployeeGrid from './components/EmployeeGrid';

import employeeData from './data/employees.json';
import { computeStats } from './utils/helpers';

function App() {
  const [quickFilter, setQuickFilter] = useState('');

  // Compute stats from full dataset
  const stats = useMemo(() => computeStats(employeeData.employees), []);

  // Handlers
  const handleSearch = useCallback((value) => {
    setQuickFilter(value);
  }, []);

  return (
    <div className="min-h-screen">
      <Header
        onSearch={handleSearch}
        employeeCount={employeeData.employees.length}
      />

      <main className="max-w-[1440px] mx-auto px-6 py-6 space-y-6">
        {/* Stats Row */}
        <StatsCards stats={stats} />

        {/* Employee Grid */}
        <EmployeeGrid
          employees={employeeData.employees}
          quickFilterText={quickFilter}
        />
      </main>
    </div>
  );
}

export default App;
