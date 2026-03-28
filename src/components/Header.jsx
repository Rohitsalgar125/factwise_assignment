import { useState } from 'react';

const Header = ({ onSearch, employeeCount }) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearch(value);
  };

  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-surface-200 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10  rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/25">
            <img src="https://factwise.io/images/FWLogos/logo192.png" alt="logo" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-surface-900 tracking-tight leading-none">
              FactWise
            </h1>
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative group">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 group-focus-within:text-brand-500 transition-colors"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              id="global-search"
              type="text"
              value={searchValue}
              onChange={handleSearch}
              placeholder="Search employees by name, department, or location..."
              className="w-full pl-10 pr-4 py-2.5 bg-surface-50 border border-surface-200 rounded-xl text-sm text-surface-700 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-400 transition-all"
            />
            {searchValue && (
              <button
                onClick={() => { setSearchValue(''); onSearch(''); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-surface-200 flex items-center justify-center hover:bg-surface-300 transition-colors"
              >
                <svg className="w-3 h-3 text-surface-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0">
          {/* Profile Dropdown */}
          <button className="flex items-center gap-3 p-1 sm:pr-2.5 rounded-full border border-transparent hover:border-surface-200 hover:bg-white hover:shadow-sm transition-all active:scale-[0.98]">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-inner ring-2 ring-white">
              RS
            </div>
            <div className="hidden sm:block text-left mr-1">
              <p className="text-sm font-bold text-surface-800 leading-tight group-hover:text-brand-700">Rohit Salgar</p>
              <p className="text-[11px] font-semibold text-surface-500 leading-tight mt-0.5">Admin</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
