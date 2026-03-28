import { useMemo, useCallback, useRef, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry, themeAlpine } from 'ag-grid-community';

import {
  EmployeeNameRenderer,
  DepartmentRenderer,
  StatusRenderer,
  PerformanceRenderer,
  SkillsRenderer,
} from './renderers';
import { formatCurrency, formatDate } from '../utils/helpers';

// Register AG Grid Community modules
ModuleRegistry.registerModules([AllCommunityModule]);

const EmployeeGrid = ({ employees, quickFilterText, onRowSelected }) => {
  const gridRef = useRef(null);
  const [gridReady, setGridReady] = useState(false);

  // ----- Column Definitions -----
  const columnDefs = useMemo(
    () => [
      {
        headerName: 'Employee',
        field: 'firstName',
        cellRenderer: EmployeeNameRenderer,
        minWidth: 250,
        flex: 2,
        filter: 'agTextColumnFilter',
        filterParams: {
          filterOptions: ['contains', 'startsWith'],
        },
        valueGetter: (params) =>
          `${params.data.firstName} ${params.data.lastName} ${params.data.email}`,
      },
      {
        headerName: 'Department',
        field: 'department',
        cellRenderer: DepartmentRenderer,
        minWidth: 150,
        flex: 1,
        filter: 'agTextColumnFilter',
      },
      {
        headerName: 'Position',
        field: 'position',
        minWidth: 160,
        flex: 1.2,
        filter: 'agTextColumnFilter',
        cellClass: 'text-sm text-surface-700 font-medium',
      },
      {
        headerName: 'Location',
        field: 'location',
        minWidth: 130,
        flex: 0.9,
        filter: 'agTextColumnFilter',
        cellRenderer: (params) => (
          <span className="inline-flex items-center gap-1.5 text-sm text-surface-600">
            <svg className="w-3.5 h-3.5 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            {params.value}
          </span>
        ),
      },
      {
        headerName: 'Salary',
        field: 'salary',
        minWidth: 120,
        flex: 0.8,
        filter: 'agNumberColumnFilter',
        valueFormatter: (params) => formatCurrency(params.value),
        cellClass: 'text-sm font-semibold text-surface-800',
        comparator: (a, b) => a - b,
      },
      {
        headerName: 'Performance',
        field: 'performanceRating',
        cellRenderer: PerformanceRenderer,
        minWidth: 160,
        flex: 1,
        filter: 'agNumberColumnFilter',
        comparator: (a, b) => a - b,
      },
      {
        headerName: 'Projects',
        field: 'projectsCompleted',
        minWidth: 100,
        flex: 0.6,
        filter: 'agNumberColumnFilter',
        cellRenderer: (params) => (
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-brand-50 text-brand-700 text-sm font-bold">
            {params.value}
          </span>
        ),
      },
      {
        headerName: 'Hire Date',
        field: 'hireDate',
        minWidth: 130,
        flex: 0.9,
        filter: 'agDateColumnFilter',
        valueFormatter: (params) => formatDate(params.value),
        cellClass: 'text-sm text-surface-500',
        comparator: (a, b) => new Date(a) - new Date(b),
      },
      {
        headerName: 'Skills',
        field: 'skills',
        cellRenderer: SkillsRenderer,
        minWidth: 220,
        flex: 1.5,
        filter: false,
        sortable: false,
        valueFormatter: (params) =>
          Array.isArray(params.value) ? params.value.join(', ') : '',
      },
      {
        headerName: 'Status',
        field: 'isActive',
        cellRenderer: StatusRenderer,
        minWidth: 120,
        flex: 0.7,
        filter: 'agTextColumnFilter',
        valueFormatter: (params) => (params.value ? 'Active' : 'Inactive'),
      },
    ],
    []
  );

  // ----- Default Column Config -----
  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      suppressMovable: false,
      suppressHeaderMenuButton: false,
      wrapText: true,
      autoHeight: true,
    }),
    []
  );

  // ----- Row Selection (v32+ object API) -----
  const rowSelection = useMemo(() => ({
    mode: 'singleRow',
    enableClickSelection: true,
  }), []);

  // ----- Grid Events -----
  const onGridReady = useCallback((params) => {
    setGridReady(true);
    params.api.sizeColumnsToFit();
  }, []);

  const onRowClicked = useCallback(
    (event) => {
      if (event.data) {
        onRowSelected(event.data);
      }
    },
    [onRowSelected]
  );

  const onGridSizeChanged = useCallback((params) => {
    params.api.sizeColumnsToFit();
  }, []);

  // ----- Export Handlers -----
  const handleExportCSV = useCallback(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.exportDataAsCsv({
        fileName: 'employees_export.csv',
        columnSeparator: ',',
      });
    }
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-surface-100 overflow-hidden animate-fade-in-up" style={{ animationDelay: '300ms' }}>
      {/* Grid Toolbar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-surface-100 bg-surface-50/50">
        <div className="flex items-center gap-2">
          <svg className="w-4.5 h-4.5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 15.75h7.5" />
          </svg>
          <h2 className="text-sm font-bold text-surface-800">Employee Directory</h2>
          <span className="text-xs text-surface-400 ml-1">
            ({employees.length} records)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            id="export-csv-btn"
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-surface-200 rounded-lg text-xs font-medium text-surface-600 hover:bg-surface-50 hover:border-surface-300 hover:text-surface-800 transition-all active:scale-95"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Export CSV
          </button>
        </div>
      </div>

      {/* AG Grid */}
      <div className="ag-theme-alpine" style={{ height: 540, width: '100%' }}>
        <AgGridReact
          ref={gridRef}
          rowData={employees}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          theme={themeAlpine}
          quickFilterText={quickFilterText}
          onGridReady={onGridReady}
          onRowClicked={onRowClicked}
          onGridSizeChanged={onGridSizeChanged}
          animateRows={true}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[5, 10, 20]}
          rowSelection={rowSelection}
          enableCellTextSelection={true}
          domLayout="normal"
          suppressCellFocus={true}
          tooltipShowDelay={300}
          getRowId={(params) => String(params.data.id)}
        />
      </div>
    </div>
  );
};

export default EmployeeGrid;
