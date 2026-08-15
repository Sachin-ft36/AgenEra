import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { 
  Play, Database, Table as TableIcon, AlertCircle, Clock, Hash, 
  RefreshCw, Trash2, Code2, Sparkles, PlusCircle, Terminal, 
  Key, CheckCircle2, Upload, FileText, X, Check 
} from 'lucide-react';
import { SQLEngine, type SQLTable } from '../../../engines/SQLEngine';
import { useLearningStore } from '../../../store/useLearningStore';

export const SQLWorkspace: React.FC<{ isEmbedded?: boolean }> = ({ isEmbedded = false }) => {
  const [query, setQuery] = useState("-- School Analytics (1,000 Students & Courses)\n-- Practice INNER JOIN queries between students and courses tables:\n\nSELECT students.name, courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id;");
  const [tables, setTables] = useState<SQLTable[]>([]);
  const [results, setResults] = useState<any[] | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [execMetrics, setExecMetrics] = useState<{ timeMs: number; rowCount: number } | null>(null);
  const [errorState, setErrorState] = useState<string | null>(null);

  // For project submission
  const { activeMissionId, dayData, setProjectTests, files, activeFileIndex, updateFileContent } = useLearningStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isProjectMode = activeMissionId === 'project_mission';

  // New Dataset Registry & View State
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>('school_analytics');
  const [activeTab, setActiveTab] = useState<'editor' | 'data_preview'>('editor');
  const [previewTable, setPreviewTable] = useState<string>('students');
  const [previewPage, setPreviewPage] = useState<number>(1);

  // Custom Data Import Modal State
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importTableName, setImportTableName] = useState('custom_employees');
  const [importCsvText, setImportCsvText] = useState(
`employee_id,name,role,salary,department,joined_date
101,Aarav Sharma,Senior Frontend Engineer,125000,Engineering,2023-01-15
102,Priya Patel,Data Scientist,135000,Data,2022-06-20
103,Rohan Verma,Backend Developer,110000,Engineering,2023-04-10
104,Ananya Gupta,Product Manager,140000,Product,2021-11-05
105,Dev Kumar,DevOps Engineer,118000,Infrastructure,2022-09-12`
  );
  const [importStatusMsg, setImportStatusMsg] = useState<{ success: boolean; text: string } | null>(null);

  const refreshSchema = async () => {
    const currentTables = await SQLEngine.getTables();
    setTables(currentTables);
    if (currentTables.length > 0 && !currentTables.some(t => t.name === previewTable)) {
      setPreviewTable(currentTables[0].name);
    }
  };

  useEffect(() => {
    const initDB = async () => {
      if (isProjectMode && !isEmbedded) {
        setSelectedDatasetId('empty');
        setQuery('-- Write your SQL queries here\n');
      } else if (!isEmbedded) {
        await SQLEngine.loadDataset('school_analytics');
      }
      await refreshSchema();
    };
    initDB();
    setResults(null);
    setErrorState(null);
    setExecMetrics(null);

    const handleLoadQueryEvent = (e: CustomEvent) => {
      if (e.detail?.query) {
        setSelectedDatasetId('school_analytics');
        SQLEngine.loadDataset('school_analytics');
        setQuery(e.detail.query);
        handleRunQuery(e.detail.query);
      }
    };
    window.addEventListener('LOAD_SQL_QUERY' as any, handleLoadQueryEvent as any);
    return () => window.removeEventListener('LOAD_SQL_QUERY' as any, handleLoadQueryEvent as any);
  }, [isProjectMode, isEmbedded]);

  useEffect(() => {
    if (isEmbedded && files && files[activeFileIndex]) {
      const activeFile = files[activeFileIndex];
      if (activeFile.name.endsWith('.sql') && activeFile.code !== query) {
        setQuery(activeFile.code);
      }
    }
  }, [isEmbedded, files, activeFileIndex]);

  const handleQueryChange = (value: string | undefined) => {
    const val = value || "";
    setQuery(val);
    if (isEmbedded && files && files[activeFileIndex] && files[activeFileIndex].name.endsWith('.sql')) {
      updateFileContent(files[activeFileIndex].name, val);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileNameClean = file.name.replace(/\.[^/.]+$/, "").replace(/[^a-zA-Z0-9_]/g, "_").toLowerCase();
      setImportTableName(fileNameClean || 'imported_table');
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        if (text) {
          setImportCsvText(text);
          setImportStatusMsg({ success: true, text: `Loaded file '${file.name}' (${file.size} bytes). Ready to import!` });
        }
      };
      reader.readAsText(file);
    }
  };

  const handleExecuteImport = async () => {
    if (!importTableName.trim()) {
      setImportStatusMsg({ success: false, text: 'Please enter a valid table name.' });
      return;
    }
    if (!importCsvText.trim()) {
      setImportStatusMsg({ success: false, text: 'Please provide CSV content or upload a CSV file.' });
      return;
    }

    const res = await SQLEngine.importCSV(importTableName, importCsvText);
    setImportStatusMsg({ success: res.success, text: res.message });

    if (res.success) {
      await refreshSchema();
      const cleanName = importTableName.toLowerCase().replace(/[^a-z0-9_]/g, '_');
      setPreviewTable(cleanName);
      setPreviewPage(1);
      setQuery(`-- Imported Dataset: ${cleanName}\nSELECT * FROM ${cleanName};`);
      await handleRunQuery(`SELECT * FROM ${cleanName};`);
      setActiveTab('data_preview');
      setTimeout(() => {
        setIsImportModalOpen(false);
      }, 900);
    }
  };

  const handleSwitchDataset = async (dsId: string) => {
    setSelectedDatasetId(dsId);
    await SQLEngine.loadDataset(dsId);
    const newTables = await SQLEngine.getTables();
    setTables(newTables);
    if (newTables.length > 0) {
      setPreviewTable(newTables[0].name);
    }
    setPreviewPage(1);
    setResults(null);
    setErrorState(null);
    setExecMetrics(null);

    if (dsId === 'school_analytics') {
      setQuery("-- School Analytics (1,000 Students & Courses)\n-- Practice INNER JOIN queries between students and courses tables:\n\nSELECT students.name, courses.course\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id;");
    } else if (dsId === 'banking') {
      setQuery("-- Banking & Financial Transactions\n-- Find all accounts with balance greater than 100,000:\n\nSELECT holder_name, account_type, balance\nFROM accounts\nWHERE balance > 100000;");
    } else if (dsId === 'hospital') {
      setQuery("-- Hospital Patient System\n-- Join patients with their appointment records:\n\nSELECT patients.full_name, appointments.appointment_date, appointments.fee\nFROM patients\nJOIN appointments ON patients.patient_id = appointments.patient_id;");
    } else {
      setQuery("-- E-Commerce Platform\n-- Write your query below:\n\nSELECT * FROM users;");
    }
  };

  const handleRunQuery = async (customQuery?: string) => {
    const q = customQuery !== undefined ? customQuery : query;
    if (!q || !q.trim()) {
      setErrorState("Please enter a valid SQL query to execute.");
      setResults(null);
      setExecMetrics(null);
      return;
    }
    
    setIsExecuting(true);
    setErrorState(null);

    const res = await SQLEngine.execute(q);
    if (res.error) {
      setErrorState(res.error);
      setResults(null);
      setExecMetrics(null);
    } else {
      setResults(res.rows);
      setExecMetrics({ timeMs: res.timeMs, rowCount: res.rows.length });
      setErrorState(null);
      await refreshSchema();
    }
    setIsExecuting(false);
  };

  const handleSubmitCode = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    // Set status to Running for all test cases
    setProjectTests((prev: any[]) => prev.map((t: any) => ({ ...t, status: 'Running', color: '#3b82f6' })));

    // Run the query first to show output
    handleRunQuery();

    setTimeout(() => {
      const codeUpper = query.toUpperCase();
      
      setProjectTests((prev: any[]) => prev.map((t: any, idx: number) => {
        let passed = false;
        
        // Day 6 SQL Employee DB rules
        if (idx === 0) passed = codeUpper.includes('CREATE TABLE') && codeUpper.includes('EMPLOYEES');
        else if (idx === 1) passed = codeUpper.includes('INSERT INTO');
        else if (idx === 2) passed = codeUpper.includes('SELECT *');
        else if (idx === 3) passed = codeUpper.includes('WHERE') && codeUpper.includes('50000');
        else if (idx === 4) passed = codeUpper.includes('WHERE') && codeUpper.includes('IT');
        else passed = query.trim().length > 20;

        return {
          ...t,
          status: passed ? 'Passed' : 'Failed',
          color: passed ? '#10b981' : '#ef4444'
        };
      }));
      setIsSubmitting(false);
    }, 800);
  };

  const handleSelectTable = (tableName: string) => {
    setPreviewTable(tableName);
    const newQ = `SELECT * FROM ${tableName};`;
    setQuery(newQ);
    handleRunQuery(newQ);
  };

  const handleInsertSampleQuery = (snippet: string) => {
    setQuery(snippet);
    handleRunQuery(snippet);
  };

  const handleClearEditor = () => {
    setQuery("-- Type your SQL query here\n");
    setResults(null);
    setErrorState(null);
    setExecMetrics(null);
  };

  const insertSnippetAtCursor = (textToInsert: string) => {
    setQuery((prev) => prev + (prev.endsWith(' ') || prev.endsWith('\n') ? '' : ' ') + textToInsert);
  };

  const currentPreviewTableData = tables.find(t => t.name === previewTable);
  const rowsPerPage = 15;
  const totalPreviewRows = currentPreviewTableData?.rows.length || 0;
  const totalPages = Math.ceil(totalPreviewRows / rowsPerPage) || 1;
  const paginatedRows = currentPreviewTableData?.rows.slice((previewPage - 1) * rowsPerPage, previewPage * rowsPerPage) || [];

  return (
    <div style={{ 
      flex: 1, 
      display: 'flex', 
      flexDirection: 'column', 
      background: '#0a0d16', 
      borderRadius: '14px', 
      border: '1px solid rgba(255,255,255,0.07)', 
      overflow: 'hidden', 
      height: '100%',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
    }}>
      
      {/* Studio Header Bar */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        padding: '0 12px', 
        height: '42px', 
        borderBottom: '1px solid rgba(255,255,255,0.06)', 
        background: 'linear-gradient(180deg, #121625 0%, #0d111c 100%)' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ 
            width: '24px', 
            height: '24px', 
            borderRadius: '6px', 
            background: 'rgba(14, 165, 233, 0.15)', 
            border: '1px solid rgba(14, 165, 233, 0.3)',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}>
            <Database size={13} color="#38bdf8" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#ffffff', fontWeight: 800, fontSize: '0.82rem', letterSpacing: '-0.3px' }}>
              Live Relational SQL Studio
            </span>
            <span style={{ 
              color: '#38bdf8', 
              fontSize: '0.6rem', 
              fontWeight: 700, 
              background: 'rgba(56, 189, 248, 0.12)', 
              border: '1px solid rgba(56, 189, 248, 0.25)', 
              padding: '1px 6px', 
              borderRadius: '8px' 
            }}>
              SQLite Engine
            </span>
          </div>
        </div>

        {/* Dataset Registry Selector & Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {!isProjectMode && !isEmbedded && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 800 }}>Dataset:</span>
              <select
                value={selectedDatasetId}
                onChange={(e) => handleSwitchDataset(e.target.value)}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  outline: 'none'
                }}
              >
                <option value="school_analytics" style={{ background: '#121625', color: '#fff' }}>School Analytics (1,000 Students)</option>
                <option value="ecommerce" style={{ background: '#121625', color: '#fff' }}>E-Commerce Platform</option>
                <option value="banking" style={{ background: '#121625', color: '#fff' }}>Banking &amp; Financials</option>
                <option value="hospital" style={{ background: '#121625', color: '#fff' }}>Hospital Patient Records</option>
              </select>
            </div>
          )}

          <button
            onClick={() => {
              setImportStatusMsg(null);
              setIsImportModalOpen(true);
            }}
            style={{ 
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
              border: 'none', 
              color: '#ffffff', 
              padding: '6px 14px', 
              borderRadius: '8px', 
              cursor: 'pointer', 
              fontSize: '0.78rem', 
              fontWeight: 800, 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px', 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              transition: 'all 0.2s ease' 
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
            title="Import custom CSV dataset file or text into SQL Studio"
          >
            <Upload size={14} /> Import CSV Data
          </button>

          {!isProjectMode && !isEmbedded && (
            <button
              onClick={async () => {
                await SQLEngine.loadDataset(selectedDatasetId);
                await refreshSchema();
                setResults(null);
                setErrorState(null);
              }}
              style={{ 
                background: 'rgba(255,255,255,0.04)', 
                border: '1px solid rgba(255,255,255,0.08)', 
                color: '#cbd5e1', 
                padding: '6px 12px', 
                borderRadius: '8px', 
                cursor: 'pointer', 
                fontSize: '0.75rem', 
                fontWeight: 700, 
                display: 'flex', 
                alignItems: 'center', 
                gap: '6px', 
                transition: 'all 0.2s ease' 
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#cbd5e1'; }}
              title="Reset dataset to initial state"
            >
              <RefreshCw size={13} /> Reset DB
            </button>
          )}
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        
        {/* Left Sidebar - Database Schema */}
        <div style={{ width: '210px', background: '#0e111c', borderRight: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
          
          {/* Database Tables Header */}
          <div style={{ padding: '10px 12px 8px 12px', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Database Tables</span>
            <span style={{ 
              background: 'rgba(59, 130, 246, 0.2)', 
              color: '#60a5fa', 
              border: '1px solid rgba(59, 130, 246, 0.3)',
              fontSize: '0.65rem', 
              padding: '2px 7px', 
              borderRadius: '8px', 
              fontWeight: 800 
            }}>
              {tables.length} {tables.length === 1 ? 'Table' : 'Tables'}
            </span>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '0 10px 10px 10px' }}>
            {tables.length === 0 ? (
              <div style={{ padding: '24px 12px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', color: '#64748b' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <PlusCircle size={22} color="#c084fc" />
                </div>
                <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#f8fafc' }}>Database is Empty</span>
                <span style={{ fontSize: '0.78rem', color: '#94a3b8', lineHeight: '1.4' }}>
                  Write a <code style={{ color: '#c084fc', background: 'rgba(168, 85, 247, 0.15)', padding: '2px 6px', borderRadius: '4px' }}>CREATE TABLE</code> query to build your first table!
                </span>
              </div>
            ) : (
              tables.map((table) => (
                <div key={table.name} style={{ marginBottom: '14px' }}>
                  {/* Table Card Button */}
                  <div
                    onClick={() => handleSelectTable(table.name)}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between', 
                      color: '#ffffff', 
                      padding: '6px 9px', 
                      borderRadius: '8px', 
                      background: previewTable === table.name ? 'rgba(59, 130, 246, 0.18)' : 'rgba(255,255,255,0.04)', 
                      fontSize: '0.78rem', 
                      cursor: 'pointer', 
                      border: previewTable === table.name ? '1.5px solid #3b82f6' : '1.5px solid rgba(255,255,255,0.08)', 
                      transition: 'all 0.2s ease' 
                    }}
                    onMouseEnter={(e) => { 
                      e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)'; 
                      e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)'; 
                    }}
                    onMouseLeave={(e) => { 
                      e.currentTarget.style.background = previewTable === table.name ? 'rgba(59, 130, 246, 0.18)' : 'rgba(255,255,255,0.04)'; 
                      e.currentTarget.style.borderColor = previewTable === table.name ? '1.5px solid #3b82f6' : 'rgba(255,255,255,0.08)'; 
                    }}
                    title={`Click to execute SELECT * FROM ${table.name}`}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                      <TableIcon size={14} color="#60a5fa" />
                      <span style={{ fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{table.name}</span>
                    </div>
                    <span style={{ fontSize: '0.65rem', color: '#cbd5e1', fontWeight: 700, flexShrink: 0, background: 'rgba(255,255,255,0.08)', padding: '1px 5px', borderRadius: '4px' }}>
                      {table.columns.length} cols
                    </span>
                  </div>

                  {/* Columns List */}
                  <div style={{ paddingLeft: '18px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    {table.columns.map((col) => {
                      const isPk = col.type.includes('PK');
                      const isFk = col.type.includes('FK');
                      return (
                        <div 
                          key={col.name} 
                          onClick={(e) => {
                            e.stopPropagation();
                            insertSnippetAtCursor(col.name);
                          }}
                          style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center', 
                            color: '#f1f5f9', 
                            fontSize: '0.72rem',
                            cursor: 'pointer',
                            padding: '2px 4px',
                            borderRadius: '4px',
                            transition: 'all 0.15s ease'
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(56, 189, 248, 0.12)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                          title={`Click to insert column '${col.name}' into SQL editor`}
                        >
                          <span style={{ fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace", fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            {isPk && <Key size={10} color="#facc15" />}
                            {col.name}
                          </span>
                          <span style={{ 
                            fontSize: '0.65rem', 
                            color: isPk ? '#facc15' : isFk ? '#c084fc' : '#94a3b8', 
                            fontWeight: 800,
                            fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace" 
                          }}>
                            {col.type}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Quick Learning Sample Queries */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '14px 16px', background: '#0b0d17' }}>
            <div style={{ fontSize: '0.85rem', color: '#f8fafc', fontWeight: 800, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} color="#facc15" /> PRACTICE TEMPLATES
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {selectedDatasetId === 'school_analytics' && (
                <>
                  <button
                    onClick={() => handleInsertSampleQuery('SELECT class, AVG(mathematics_marks) AS avg_math FROM students GROUP BY class;')}
                    style={{ background: 'transparent', border: 'none', color: '#60a5fa', textAlign: 'left', fontSize: '0.85rem', cursor: 'pointer', padding: '4px 0', fontWeight: 700 }}
                  >
                    › AVG Math marks by class
                  </button>
                  <button
                    onClick={() => handleInsertSampleQuery('SELECT * FROM students WHERE mathematics_marks >= 90;')}
                    style={{ background: 'transparent', border: 'none', color: '#60a5fa', textAlign: 'left', fontSize: '0.85rem', cursor: 'pointer', padding: '4px 0', fontWeight: 700 }}
                  >
                    › Top scorers (Maths &gt;= 90)
                  </button>
                </>
              )}
              {selectedDatasetId === 'ecommerce' && (
                <>
                  <button
                    onClick={() => handleInsertSampleQuery('SELECT * FROM users;')}
                    style={{ background: 'transparent', border: 'none', color: '#60a5fa', textAlign: 'left', fontSize: '0.85rem', cursor: 'pointer', padding: '4px 0', fontWeight: 700 }}
                  >
                    › SELECT all users
                  </button>
                  <button
                    onClick={() => handleInsertSampleQuery('SELECT users.name, orders.amount FROM users JOIN orders ON users.id = orders.user_id;')}
                    style={{ background: 'transparent', border: 'none', color: '#60a5fa', textAlign: 'left', fontSize: '0.85rem', cursor: 'pointer', padding: '4px 0', fontWeight: 700 }}
                  >
                    › JOIN Users &amp; Orders
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Main Editor & Execution Results Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          
          {/* Editor Header Bar with Tab Switcher */}
          <div style={{ padding: '8px 16px', background: '#141724', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* View Mode Tabs */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => setActiveTab('editor')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: activeTab === 'editor' ? 'linear-gradient(135deg, #2563eb, #1d4ed8)' : 'transparent',
                  color: activeTab === 'editor' ? '#ffffff' : '#94a3b8',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: activeTab === 'editor' ? '0 2px 10px rgba(37, 99, 235, 0.4)' : 'none'
                }}
              >
                <Code2 size={15} /> SQL Query Editor
              </button>
              <button
                onClick={() => setActiveTab('data_preview')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: activeTab === 'data_preview' ? 'linear-gradient(135deg, #9333ea, #7e22ce)' : 'transparent',
                  color: activeTab === 'data_preview' ? '#ffffff' : '#94a3b8',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: activeTab === 'data_preview' ? '0 2px 10px rgba(147, 51, 234, 0.4)' : 'none'
                }}
              >
                <TableIcon size={15} /> Data Preview (Seed Rows)
              </button>
            </div>

            {/* Action Buttons for Editor View */}
            {activeTab === 'editor' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  onClick={handleClearEditor}
                  style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    color: '#fca5a5',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    padding: '5px 12px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}
                  title="Clear editor text"
                >
                  <Trash2 size={13} color="#ef4444" /> Clear Editor
                </button>

                <button
                  onClick={() => handleRunQuery()}
                  disabled={isExecuting}
                  style={{ 
                    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)', 
                    color: '#ffffff', 
                    border: 'none', 
                    padding: '6px 18px', 
                    borderRadius: '6px', 
                    cursor: isExecuting ? 'not-allowed' : 'pointer', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '6px', 
                    fontSize: '0.78rem', 
                    fontWeight: 800, 
                    opacity: isExecuting ? 0.7 : 1,
                    boxShadow: '0 2px 12px rgba(37, 99, 235, 0.4)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => { if (!isExecuting) e.currentTarget.style.transform = 'translateY(-1px)'; }}
                  onMouseLeave={(e) => { if (!isExecuting) e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <Play size={13} fill="#ffffff" /> {isExecuting ? 'Running...' : 'Run Query'}
                </button>
                
                {isProjectMode && !isEmbedded && (
                  <button
                    onClick={handleSubmitCode}
                    disabled={isSubmitting}
                    style={{ 
                      background: isSubmitting ? '#9333ea' : 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)', 
                      color: '#ffffff', 
                      border: 'none', 
                      padding: '6px 18px', 
                      borderRadius: '6px', 
                      cursor: isSubmitting ? 'not-allowed' : 'pointer', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '6px', 
                      fontSize: '0.78rem', 
                      fontWeight: 800, 
                      opacity: isSubmitting ? 0.8 : 1,
                      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                      transition: 'all 0.2s ease',
                      marginLeft: '10px'
                    }}
                    onMouseEnter={(e) => { if (!isSubmitting) e.currentTarget.style.transform = 'translateY(-1px)'; }}
                    onMouseLeave={(e) => { if (!isSubmitting) e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    {isSubmitting ? 'Testing...' : 'Submit Code'}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* TAB 1: CODE EDITOR & OUTPUT */}
          {activeTab === 'editor' && (
            <>
              {/* Quick Keyword Helper Toolbar */}
              <div style={{ padding: '5px 16px', background: '#10121d', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.64rem', color: '#64748b', fontWeight: 800, marginRight: '4px' }}>QUICK KEYWORDS:</span>
                {['SELECT * FROM', 'WHERE', 'ORDER BY', 'GROUP BY', 'JOIN', 'ON', 'INSERT INTO'].map((kw) => (
                  <button
                    key={kw}
                    onClick={() => insertSnippetAtCursor(kw)}
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: '#93c5fd',
                      fontSize: '0.64rem',
                      fontWeight: 700,
                      fontFamily: 'monospace',
                      padding: '3px 8px',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(59, 130, 246, 0.15)'; e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                  >
                    + {kw}
                  </button>
                ))}
              </div>

              {/* Monaco Code Editor */}
              <div style={{ flex: 1, background: '#1e1e1e', position: 'relative', minHeight: '150px' }}>
                <Editor
                  height="100%"
                  defaultLanguage="sql"
                  theme="vs-dark"
                  value={query}
                  onChange={handleQueryChange}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    padding: { top: 16 },
                    scrollBeyondLastLine: false,
                    wordWrap: 'on',
                    smoothScrolling: true,
                    automaticLayout: true
                  }}
                />
              </div>

              {/* Execution Output Pane */}
              <div style={{ height: '200px', background: '#080a11', display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                {/* Output Header Bar */}
                <div style={{ padding: '8px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.78rem', color: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0e111c' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Terminal size={14} color="#60a5fa" />
                    <span style={{ fontWeight: 800 }}>Execution Output</span>
                  </div>

                  {execMetrics && (
                    <div style={{ display: 'flex', gap: '14px', color: '#94a3b8', fontSize: '0.72rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 700 }}><Hash size={12} color="#60a5fa" /> {execMetrics.rowCount} rows</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#34d399', fontWeight: 700 }}><Clock size={12} /> {execMetrics.timeMs} ms</span>
                    </div>
                  )}
                </div>

                <div style={{ flex: 1, padding: '12px 16px', overflow: 'auto' }}>
                  {errorState && (
                    <div style={{ background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '10px 14px', borderRadius: '8px', color: '#fca5a5', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <AlertCircle size={16} color="#ef4444" />
                      {errorState}
                    </div>
                  )}

                  {!results && !errorState && (
                    <div style={{ color: '#94a3b8', fontSize: '0.82rem', fontStyle: 'italic', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '8px' }}>
                      <Terminal size={18} color="#3b82f6" />
                      <span>Click <strong style={{ color: '#3b82f6' }}>"Run Query"</strong> button above to execute your SQL code and view output here.</span>
                    </div>
                  )}

                  {results && results.length === 0 && !errorState && (
                    <div style={{ color: '#94a3b8', fontSize: '0.82rem', fontStyle: 'italic', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '6px' }}>
                      <CheckCircle2 size={16} color="#34d399" />
                      <span>Query executed successfully. 0 rows returned.</span>
                    </div>
                  )}

                  {results && results.length > 0 && !errorState && (
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                          {Object.keys(results[0]).map((key) => (
                            <th key={key} style={{ padding: '8px 12px', textAlign: 'left', color: '#60a5fa', fontWeight: 800, background: 'rgba(255,255,255,0.03)', fontFamily: 'monospace', letterSpacing: '0.3px' }}>{key}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {results.map((row, rIdx) => (
                          <tr key={rIdx} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', background: rIdx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                            {Object.values(row).map((val: any, cIdx) => (
                              <td key={cIdx} style={{ padding: '8px 12px', color: '#e2e8f0', fontFamily: 'monospace' }}>
                                {val === null ? <span style={{ color: '#64748b', fontStyle: 'italic' }}>NULL</span> : String(val)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </>
          )}

          {/* TAB 2: SEED DATA PREVIEW TAB */}
          {activeTab === 'data_preview' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0b0d17', padding: '16px', overflow: 'hidden' }}>
              {/* Header Selector & Pagination controls */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', background: '#121625', padding: '10px 16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#f8fafc' }}>Select Table to Preview:</span>
                  <select
                    value={previewTable}
                    onChange={(e) => { setPreviewTable(e.target.value); setPreviewPage(1); }}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: '#60a5fa',
                      fontSize: '0.85rem',
                      fontWeight: 800,
                      padding: '5px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      outline: 'none'
                    }}
                  >
                    {tables.map(t => (
                      <option key={t.name} value={t.name} style={{ background: '#121625', color: '#fff' }}>
                        {t.name} ({t.rows.length} rows)
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 700 }}>
                    Showing {(previewPage - 1) * rowsPerPage + 1}–{Math.min(previewPage * rowsPerPage, totalPreviewRows)} of {totalPreviewRows} rows
                  </span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      disabled={previewPage <= 1}
                      onClick={() => setPreviewPage(p => Math.max(1, p - 1))}
                      style={{
                        background: previewPage <= 1 ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: previewPage <= 1 ? '#64748b' : '#fff',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        cursor: previewPage <= 1 ? 'not-allowed' : 'pointer'
                      }}
                    >
                      ‹ Previous
                    </button>
                    <button
                      disabled={previewPage >= totalPages}
                      onClick={() => setPreviewPage(p => Math.min(totalPages, p + 1))}
                      style={{
                        background: previewPage >= totalPages ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: previewPage >= totalPages ? '#64748b' : '#fff',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        cursor: previewPage >= totalPages ? 'not-allowed' : 'pointer'
                      }}
                    >
                      Next ›
                    </button>
                  </div>
                </div>
              </div>

              {/* Data Table */}
              <div style={{ flex: 1, overflow: 'auto', background: '#0e111c', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                {paginatedRows.length === 0 ? (
                  <div style={{ color: '#94a3b8', padding: '30px', textAlign: 'center' }}>No rows available in table '{previewTable}'</div>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)', position: 'sticky', top: 0 }}>
                        {Object.keys(paginatedRows[0]).map((colName) => (
                          <th key={colName} style={{ padding: '10px 14px', textAlign: 'left', color: '#c084fc', fontWeight: 800, fontFamily: 'monospace' }}>
                            {colName}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedRows.map((row, rIdx) => (
                        <tr key={rIdx} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', background: rIdx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                          {Object.values(row).map((val: any, cIdx) => (
                            <td key={cIdx} style={{ padding: '9px 14px', color: '#e2e8f0', fontFamily: 'monospace' }}>
                              {val === null ? <span style={{ color: '#64748b', fontStyle: 'italic' }}>NULL</span> : String(val)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CUSTOM DATASET / CSV IMPORT MODAL */}
      {isImportModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(4, 6, 12, 0.88)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '820px',
            background: 'linear-gradient(165deg, #111526 0%, #0a0d18 100%)',
            border: '1.5px solid rgba(16, 185, 129, 0.4)',
            borderRadius: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
            animation: 'fadeIn 0.25s ease'
          }}>
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '14px', 
                  background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.25), rgba(5, 150, 105, 0.15))', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  border: '1.5px solid rgba(16, 185, 129, 0.4)',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}>
                  <Upload size={24} color="#34d399" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#ffffff', margin: 0, letterSpacing: '-0.4px' }}>
                    Import Custom Dataset
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#94a3b8', margin: '4px 0 0 0', fontWeight: 500 }}>
                    Seed custom CSV files directly into the relational SQLite execution engine
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsImportModalOpen(false)}
                style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  color: '#94a3b8', 
                  cursor: 'pointer', 
                  padding: '8px', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#94a3b8'; }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Target Table Name Input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 800, color: '#cbd5e1', letterSpacing: '0.2px' }}>
                Target Database Table Name:
              </label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <div style={{ position: 'absolute', left: '14px', color: '#34d399', display: 'flex', alignItems: 'center' }}>
                  <TableIcon size={18} />
                </div>
                <input
                  type="text"
                  value={importTableName}
                  onChange={(e) => setImportTableName(e.target.value)}
                  placeholder="e.g. employees_2026"
                  style={{
                    width: '100%',
                    background: '#070913',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '12px',
                    padding: '12px 14px 12px 42px',
                    color: '#34d399',
                    fontSize: '1.05rem',
                    fontWeight: 800,
                    fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace",
                    outline: 'none',
                    transition: 'all 0.2s ease'
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#10b981'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)'; }}
                />
              </div>
            </div>

            {/* File Upload Zone */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 800, color: '#cbd5e1', letterSpacing: '0.2px' }}>
                Option 1: Upload CSV File
              </label>
              <label style={{
                border: '2px dashed rgba(16, 185, 129, 0.4)',
                borderRadius: '14px',
                padding: '20px',
                textAlign: 'center',
                cursor: 'pointer',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.06) 0%, rgba(5, 150, 105, 0.03) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#10b981'; e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.4)'; e.currentTarget.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.06) 0%, rgba(5, 150, 105, 0.03) 100%)'; }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={22} color="#34d399" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '0.94rem', fontWeight: 800, color: '#ffffff' }}>Choose .CSV File from Device</span>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Supports UTF-8 encoded CSV files up to 10MB</span>
                </div>
                <input type="file" accept=".csv" onChange={handleFileUpload} style={{ display: 'none' }} />
              </label>
            </div>

            {/* Raw CSV Content Textarea */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: 800, color: '#cbd5e1', letterSpacing: '0.2px' }}>
                  Option 2: Raw CSV Data Editor
                </label>
                <button
                  onClick={() => {
                    setImportTableName('company_sales');
                    setImportCsvText(
`sale_id,product_name,category,sales_amount,units_sold,sale_date
1,MacBook Pro M3,Electronics,1999.00,2,2026-08-01
2,Logitech MX Master,Accessories,99.99,5,2026-08-02
3,LG 4K Monitor,Electronics,450.50,1,2026-08-03
4,Ergonomic Chair,Furniture,299.00,3,2026-08-04
5,Mechanical Keyboard,Accessories,149.00,4,2026-08-05`
                    );
                    setImportStatusMsg({ success: true, text: 'Loaded sample Company Sales dataset!' });
                  }}
                  style={{ background: 'transparent', border: 'none', color: '#60a5fa', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                >
                  <Sparkles size={13} color="#60a5fa" /> Load Sample Sales Dataset
                </button>
              </div>
              <textarea
                rows={9}
                value={importCsvText}
                onChange={(e) => setImportCsvText(e.target.value)}
                spellCheck={false}
                placeholder="col1,col2,col3..."
                style={{
                  background: '#070913',
                  border: '1.5px solid rgba(255,255,255,0.12)',
                  borderRadius: '12px',
                  padding: '14px',
                  color: '#f1f5f9',
                  fontSize: '0.92rem',
                  fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace",
                  outline: 'none',
                  resize: 'vertical',
                  lineHeight: '1.6'
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = '#10b981'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; }}
              />
            </div>

            {/* Status Feedback Message */}
            {importStatusMsg && (
              <div style={{
                background: importStatusMsg.success ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                border: importStatusMsg.success ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(239, 68, 68, 0.4)',
                borderRadius: '12px',
                padding: '12px 16px',
                color: importStatusMsg.success ? '#34d399' : '#fca5a5',
                fontSize: '0.88rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                {importStatusMsg.success ? <Check size={18} color="#34d399" /> : <AlertCircle size={18} color="#ef4444" />}
                {importStatusMsg.text}
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '14px', marginTop: '6px' }}>
              <button
                onClick={() => setIsImportModalOpen(false)}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#cbd5e1',
                  padding: '11px 22px',
                  borderRadius: '12px',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteImport}
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  border: 'none',
                  color: '#ffffff',
                  padding: '11px 28px',
                  borderRadius: '12px',
                  fontSize: '0.94rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)'; }}
              >
                <Database size={18} color="#ffffff" /> Import Table to Engine
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
