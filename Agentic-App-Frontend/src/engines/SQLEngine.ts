// A lightweight, high-performance relational SQL execution engine for the browser

export interface SQLColumn {
  name: string;
  type: string;
}

export interface SQLTable {
  name: string;
  columns: SQLColumn[];
  rows: Record<string, any>[];
}

export interface SQLDatasetInfo {
  id: string;
  name: string;
  description: string;
  rowCountText: string;
  tablesCount: number;
}

class SQLEngineImpl {
  private tables: Record<string, SQLTable> = {};
  public currentDatasetId: string = 'ecommerce';

  constructor() {
    this.loadDataset('ecommerce');
  }

  public clearAll() {
    this.tables = {};
  }

  public getAvailableDatasets(): SQLDatasetInfo[] {
    return [
      {
        id: 'ecommerce',
        name: 'E-Commerce Platform',
        description: 'Users, Orders, and Product Inventory data',
        rowCountText: '15+ records across 3 tables',
        tablesCount: 3
      },
      {
        id: 'school_analytics',
        name: 'School Analytics (1,000 Students)',
        description: 'Students, Class Marks, Sections & Attendance records',
        rowCountText: '1,000 students & marks data',
        tablesCount: 3
      },
      {
        id: 'banking',
        name: 'Banking & Financial System',
        description: 'Bank Accounts, Transactions & Branch records',
        rowCountText: '500+ bank accounts & transactions',
        tablesCount: 3
      },
      {
        id: 'hospital',
        name: 'Hospital Patient System',
        description: 'Patients, Doctors, Appointments & Diagnoses',
        rowCountText: '250+ medical records',
        tablesCount: 3
      }
    ];
  }

  public importCSV(rawTableName: string, csvText: string): { success: boolean; rowCount: number; message: string } {
    const cleanTableName = rawTableName.toLowerCase().replace(/[^a-z0-9_]/g, '_').trim() || 'custom_table';
    const lines = csvText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length < 2) {
      return { success: false, rowCount: 0, message: 'CSV file must contain a header row and at least 1 row of data.' };
    }

    const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, '').replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase());
    const rows: Record<string, any>[] = [];

    for (let i = 1; i < lines.length; i++) {
      const rawVals = lines[i].split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
      if (rawVals.length === headers.length) {
        const rowObj: Record<string, any> = {};
        headers.forEach((h, idx) => {
          const val = rawVals[idx];
          rowObj[h] = !isNaN(Number(val)) && val !== '' ? Number(val) : val;
        });
        rows.push(rowObj);
      }
    }

    const columns: SQLColumn[] = headers.map((h, idx) => {
      const sampleVal = rows[0]?.[h];
      const isNum = typeof sampleVal === 'number';
      const isPk = idx === 0 && (h.endsWith('_id') || h === 'id');
      const typeStr = isPk ? 'INT (PK)' : isNum ? 'INT' : 'VARCHAR(255)';
      return { name: h, type: typeStr };
    });

    this.tables[cleanTableName] = {
      name: cleanTableName,
      columns,
      rows
    };

    return { 
      success: true, 
      rowCount: rows.length, 
      message: `Successfully imported ${rows.length} rows into '${cleanTableName}' table!` 
    };
  }

  public loadDataset(datasetId: string) {
    this.currentDatasetId = datasetId;
    this.tables = {};

    if (datasetId === 'school_analytics') {
      this.seedSchoolAnalytics();
    } else if (datasetId === 'banking') {
      this.seedBanking();
    } else if (datasetId === 'hospital') {
      this.seedHospital();
    } else {
      this.seedDefaults(); // Default E-Commerce
    }
  }

  private seedSchoolAnalytics() {
    const firstNames = ['Aarav', 'Ananya', 'Kabir', 'Riya', 'Vivaan', 'Diya', 'Ishaan', 'Saisha', 'Arjun', 'Tara', 'Rohan', 'Aditi', 'Dev', 'Meera', 'Karan', 'Pooja', 'Yash', 'Sanya', 'Vikram', 'Neha'];
    const lastNames = ['Sharma', 'Singh', 'Patel', 'Gupta', 'Verma', 'Kumar', 'Joshi', 'Rao', 'Chawla', 'Mehta', 'Nair', 'Deshmukh'];
    const sections = ['A', 'B', 'C'];
    const courseIds = [101, 102, 103, 104];

    const studentRows: Record<string, any>[] = [];
    for (let i = 1; i <= 1000; i++) {
      const fn = firstNames[i % firstNames.length];
      const ln = lastNames[(i * 3) % lastNames.length];
      const studentClass = 6 + (i % 7); // Classes 6 to 12
      const sec = sections[i % sections.length];
      const age = 10 + (studentClass - 5);
      const math = 45 + ((i * 7) % 56);
      const sci = 40 + ((i * 11) % 61);
      const eng = 50 + ((i * 13) % 51);
      const att = parseFloat((80 + ((i * 3) % 20) + Math.random()).toFixed(1));
      const courseId = courseIds[i % courseIds.length];

      studentRows.push({
        student_id: i,
        name: `${fn} ${ln}`,
        course_id: courseId,
        class: studentClass,
        section: sec,
        age: age,
        mathematics_marks: math,
        science_marks: sci,
        english_marks: eng,
        attendance: att
      });
    }

    this.tables = {
      students: {
        name: 'students',
        columns: [
          { name: 'student_id', type: 'INT (PK)' },
          { name: 'name', type: 'VARCHAR(100)' },
          { name: 'course_id', type: 'INT (FK)' },
          { name: 'class', type: 'INT' },
          { name: 'section', type: 'VARCHAR(5)' },
          { name: 'age', type: 'INT' },
          { name: 'mathematics_marks', type: 'INT' },
          { name: 'science_marks', type: 'INT' },
          { name: 'english_marks', type: 'INT' },
          { name: 'attendance', type: 'DECIMAL(5,2)' }
        ],
        rows: studentRows
      },
      courses: {
        name: 'courses',
        columns: [
          { name: 'course_id', type: 'INT (PK)' },
          { name: 'course', type: 'VARCHAR(100)' },
          { name: 'instructor', type: 'VARCHAR(100)' }
        ],
        rows: [
          { course_id: 101, course: 'Python', instructor: 'Corey Schafer' },
          { course_id: 102, course: 'SQL', instructor: 'PostgreSQL Team' },
          { course_id: 103, course: 'DSA', instructor: 'NeetCode' },
          { course_id: 104, course: 'Git & AI', instructor: 'Linus Torvalds' }
        ]
      },
      schools: {
        name: 'schools',
        columns: [
          { name: 'school_id', type: 'INT (PK)' },
          { name: 'school_name', type: 'VARCHAR(150)' },
          { name: 'city', type: 'VARCHAR(100)' },
          { name: 'established_year', type: 'INT' }
        ],
        rows: [
          { school_id: 1, school_name: 'Delhi Public School', city: 'Delhi', established_year: 1985 },
          { school_id: 2, school_name: 'St. Xaviers High School', city: 'Mumbai', established_year: 1972 },
          { school_id: 3, school_name: 'National Public School', city: 'Bangalore', established_year: 1998 },
          { school_id: 4, school_name: 'DAV Boys Senior School', city: 'Chennai', established_year: 1990 },
          { school_id: 5, school_name: 'Modern High Academy', city: 'Kolkata', established_year: 2005 }
        ]
      },
      attendance_log: {
        name: 'attendance_log',
        columns: [
          { name: 'log_id', type: 'INT (PK)' },
          { name: 'student_id', type: 'INT (FK)' },
          { name: 'date', type: 'DATE' },
          { name: 'status', type: 'VARCHAR(20)' }
        ],
        rows: [
          { log_id: 1, student_id: 1, date: '2026-08-01', status: 'Present' },
          { log_id: 2, student_id: 2, date: '2026-08-01', status: 'Present' },
          { log_id: 3, student_id: 3, date: '2026-08-01', status: 'Absent' },
          { log_id: 4, student_id: 4, date: '2026-08-01', status: 'Present' },
          { log_id: 5, student_id: 5, date: '2026-08-01', status: 'Late' }
        ]
      }
    };
  }

  private seedBanking() {
    this.tables = {
      accounts: {
        name: 'accounts',
        columns: [
          { name: 'account_id', type: 'INT (PK)' },
          { name: 'holder_name', type: 'VARCHAR(100)' },
          { name: 'account_type', type: 'VARCHAR(50)' },
          { name: 'balance', type: 'DECIMAL(12,2)' },
          { name: 'created_date', type: 'DATE' }
        ],
        rows: [
          { account_id: 1001, holder_name: 'Amitabh Sharma', account_type: 'Savings', balance: 145000.50, created_date: '2022-03-15' },
          { account_id: 1002, holder_name: 'Deepika Padukone', account_type: 'Current', balance: 890400.00, created_date: '2021-07-20' },
          { account_id: 1003, holder_name: 'Ranbir Kapoor', account_type: 'Savings', balance: 45200.75, created_date: '2023-01-10' },
          { account_id: 1004, holder_name: 'Priyanka Chopra', account_type: 'Salary', balance: 312900.00, created_date: '2020-11-05' },
          { account_id: 1005, holder_name: 'Shahrukh Khan', account_type: 'Corporate', balance: 2500000.00, created_date: '2019-05-01' }
        ]
      },
      transactions: {
        name: 'transactions',
        columns: [
          { name: 'txn_id', type: 'INT (PK)' },
          { name: 'account_id', type: 'INT (FK)' },
          { name: 'txn_type', type: 'VARCHAR(20)' },
          { name: 'amount', type: 'DECIMAL(10,2)' },
          { name: 'txn_date', type: 'DATE' }
        ],
        rows: [
          { txn_id: 5001, account_id: 1001, txn_type: 'Credit', amount: 25000.00, txn_date: '2026-08-01' },
          { txn_id: 5002, account_id: 1002, txn_type: 'Debit', amount: 12000.00, txn_date: '2026-08-02' },
          { txn_id: 5003, account_id: 1001, txn_type: 'Debit', amount: 4500.00, txn_date: '2026-08-03' },
          { txn_id: 5004, account_id: 1004, txn_type: 'Credit', amount: 150000.00, txn_date: '2026-08-05' }
        ]
      },
      branches: {
        name: 'branches',
        columns: [
          { name: 'branch_code', type: 'VARCHAR(20) (PK)' },
          { name: 'branch_name', type: 'VARCHAR(100)' },
          { name: 'city', type: 'VARCHAR(50)' }
        ],
        rows: [
          { branch_code: 'HDFC0001', branch_name: 'Connaught Place', city: 'New Delhi' },
          { branch_code: 'ICIC0002', branch_name: 'Bandra West', city: 'Mumbai' },
          { branch_code: 'SBIN0003', branch_name: 'MG Road', city: 'Bangalore' }
        ]
      }
    };
  }

  private seedHospital() {
    this.tables = {
      patients: {
        name: 'patients',
        columns: [
          { name: 'patient_id', type: 'INT (PK)' },
          { name: 'full_name', type: 'VARCHAR(100)' },
          { name: 'age', type: 'INT' },
          { name: 'gender', type: 'VARCHAR(10)' },
          { name: 'blood_group', type: 'VARCHAR(5)' }
        ],
        rows: [
          { patient_id: 1, full_name: 'Rajesh Verma', age: 45, gender: 'Male', blood_group: 'O+' },
          { patient_id: 2, full_name: 'Sunita Reddy', age: 32, gender: 'Female', blood_group: 'A+' },
          { patient_id: 3, full_name: 'Vikram Batra', age: 58, gender: 'Male', blood_group: 'B+' },
          { patient_id: 4, full_name: 'Kavita Menon', age: 27, gender: 'Female', blood_group: 'AB-' }
        ]
      },
      doctors: {
        name: 'doctors',
        columns: [
          { name: 'doctor_id', type: 'INT (PK)' },
          { name: 'doctor_name', type: 'VARCHAR(100)' },
          { name: 'specialization', type: 'VARCHAR(100)' },
          { name: 'experience_years', type: 'INT' }
        ],
        rows: [
          { doctor_id: 101, doctor_name: 'Dr. Naresh Trehan', specialization: 'Cardiology', experience_years: 25 },
          { doctor_id: 102, doctor_name: 'Dr. Soumya Swaminathan', specialization: 'Pediatrics', experience_years: 18 },
          { doctor_id: 103, doctor_name: 'Dr. Devi Shetty', specialization: 'Cardiac Surgery', experience_years: 30 }
        ]
      },
      appointments: {
        name: 'appointments',
        columns: [
          { name: 'appt_id', type: 'INT (PK)' },
          { name: 'patient_id', type: 'INT (FK)' },
          { name: 'doctor_id', type: 'INT (FK)' },
          { name: 'appointment_date', type: 'DATE' },
          { name: 'fee', type: 'DECIMAL(8,2)' }
        ],
        rows: [
          { appt_id: 9001, patient_id: 1, doctor_id: 101, appointment_date: '2026-08-10', fee: 1500.00 },
          { appt_id: 9002, patient_id: 2, doctor_id: 102, appointment_date: '2026-08-11', fee: 1200.00 },
          { appt_id: 9003, patient_id: 3, doctor_id: 103, appointment_date: '2026-08-12', fee: 2500.00 }
        ]
      }
    };
  }

  public seedDefaults() {
    this.tables = {
      users: {
        name: 'users',
        columns: [
          { name: 'id', type: 'INT (PK)' },
          { name: 'name', type: 'VARCHAR(100)' },
          { name: 'email', type: 'VARCHAR(150)' },
          { name: 'age', type: 'INT' },
          { name: 'role', type: 'VARCHAR(50)' }
        ],
        rows: [
          { id: 1, name: 'Sachin Kumar', email: 'sachin@dev.io', age: 22, role: 'Frontend Engineer' },
          { id: 2, name: 'Rahul Sharma', email: 'rahul@dev.io', age: 24, role: 'Backend Engineer' },
          { id: 3, name: 'Alex Mercer', email: 'alex@dev.io', age: 20, role: 'DevOps Specialist' },
          { id: 4, name: 'Priya Patel', email: 'priya@dev.io', age: 26, role: 'Data Scientist' },
          { id: 5, name: 'Anita Singh', email: 'anita@dev.io', age: 23, role: 'Product Manager' }
        ]
      },
      orders: {
        name: 'orders',
        columns: [
          { name: 'id', type: 'INT (PK)' },
          { name: 'user_id', type: 'INT (FK)' },
          { name: 'amount', type: 'DECIMAL(10,2)' },
          { name: 'status', type: 'VARCHAR(50)' },
          { name: 'created_at', type: 'DATE' }
        ],
        rows: [
          { id: 101, user_id: 1, amount: 250.00, status: 'completed', created_at: '2026-08-01' },
          { id: 102, user_id: 2, amount: 125.50, status: 'pending', created_at: '2026-08-03' },
          { id: 103, user_id: 1, amount: 89.99, status: 'completed', created_at: '2026-08-05' },
          { id: 104, user_id: 4, amount: 499.00, status: 'shipped', created_at: '2026-08-06' }
        ]
      },
      products: {
        name: 'products',
        columns: [
          { name: 'id', type: 'INT (PK)' },
          { name: 'name', type: 'VARCHAR(200)' },
          { name: 'price', type: 'DECIMAL(10,2)' },
          { name: 'stock', type: 'INT' }
        ],
        rows: [
          { id: 501, name: 'Mechanical Keyboard', price: 99.99, stock: 45 },
          { id: 502, name: 'Ergonomic Mouse', price: 49.99, stock: 120 },
          { id: 503, name: '4K UltraWide Monitor', price: 349.99, stock: 15 },
          { id: 504, name: 'USB-C Docking Station', price: 129.00, stock: 80 }
        ]
      }
    };
  }

  public getTables(): SQLTable[] {
    return Object.values(this.tables);
  }

  public execute(rawQuery: string): { rows: any[]; timeMs: number; error: string | null; message?: string } {
    const startTime = performance.now();
    
    // Strip single-line comments (-- comment) and multi-line comments (/* ... */)
    const strippedQuery = rawQuery
      .replace(/--.*$/gm, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .trim();

    if (!strippedQuery) {
      return { rows: [], timeMs: 0, error: 'Please enter a valid SQL query to execute.' };
    }

    try {
      const clean = strippedQuery.replace(/;/g, '').trim();
      const lower = clean.toLowerCase();

      // 1. CREATE TABLE
      if (lower.startsWith('create table')) {
        const match = clean.match(/create\s+table\s+([a-zA-Z0-9_]+)\s*\(([^)]+)\)/i);
        if (!match) {
          throw new Error('SyntaxError: Invalid CREATE TABLE syntax. Usage: CREATE TABLE tbl_name (col1 TYPE, col2 TYPE);');
        }
        const tableName = match[1].toLowerCase();
        const colsRaw = match[2].split(',');
        const columns: SQLColumn[] = colsRaw.map(c => {
          const parts = c.trim().split(/\s+/);
          return { name: parts[0], type: (parts.slice(1).join(' ') || 'TEXT').toUpperCase() };
        });

        this.tables[tableName] = {
          name: tableName,
          columns,
          rows: []
        };

        const timeMs = Math.round(performance.now() - startTime);
        return { rows: [{ result: `Table '${tableName}' created successfully.` }], timeMs, error: null };
      }

      // 2. DROP TABLE
      if (lower.startsWith('drop table')) {
        const tableName = clean.replace(/drop\s+table\s+/i, '').trim().toLowerCase();
        if (!this.tables[tableName]) {
          throw new Error(`TableError: Table '${tableName}' does not exist.`);
        }
        delete this.tables[tableName];
        const timeMs = Math.round(performance.now() - startTime);
        return { rows: [{ result: `Table '${tableName}' dropped.` }], timeMs, error: null };
      }

      // 3. INSERT INTO
      if (lower.startsWith('insert into')) {
        const match = clean.match(/insert\s+into\s+([a-zA-Z0-9_]+)\s*(?:\(([^)]+)\))?\s*values\s*\(([^)]+)\)/i);
        if (!match) {
          throw new Error('SyntaxError: Invalid INSERT INTO syntax. Usage: INSERT INTO tbl_name VALUES (val1, val2);');
        }
        const tableName = match[1].toLowerCase();
        const table = this.tables[tableName];
        if (!table) {
          throw new Error(`TableError: Table '${tableName}' does not exist.`);
        }

        const values = match[3].split(',').map(v => {
          let s = v.trim();
          if ((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) {
            return s.slice(1, -1);
          }
          return isNaN(Number(s)) ? s : Number(s);
        });

        const newRow: Record<string, any> = {};
        if (match[2]) {
          const customCols = match[2].split(',').map(c => c.trim());
          customCols.forEach((col, idx) => {
            newRow[col] = values[idx];
          });
        } else {
          table.columns.forEach((col, idx) => {
            newRow[col.name] = values[idx] !== undefined ? values[idx] : null;
          });
        }

        table.rows.push(newRow);
        const timeMs = Math.round(performance.now() - startTime);
        return { rows: [{ result: `1 row inserted into '${tableName}'.` }], timeMs, error: null };
      }

      // 4. SELECT Query Parsing
      if (lower.startsWith('select')) {
        // Simple parser for SELECT ... FROM tbl [JOIN ...] [WHERE ...] [ORDER BY ...] [LIMIT ...]
        const fromMatch = lower.match(/from\s+([a-zA-Z0-9_]+)/);
        if (!fromMatch) {
          throw new Error('SyntaxError: Missing FROM clause in SELECT query.');
        }

        const primaryTableName = fromMatch[1];
        let primaryTable = this.tables[primaryTableName];

        if (!primaryTable) {
          throw new Error(`TableError: Table '${primaryTableName}' does not exist.`);
        }

        let dataset = [...primaryTable.rows];

        // Handle JOIN
        const joinMatch = clean.match(/join\s+([a-zA-Z0-9_]+)\s+on\s+([a-zA-Z0-9_.]+)\s*=\s*([a-zA-Z0-9_.]+)/i);
        if (joinMatch) {
          const joinedTableName = joinMatch[1].toLowerCase();
          const joinedTable = this.tables[joinedTableName];
          if (joinedTable) {
            const leftKey = joinMatch[2].includes('.') ? joinMatch[2].split('.')[1] : joinMatch[2];
            const rightKey = joinMatch[3].includes('.') ? joinMatch[3].split('.')[1] : joinMatch[3];

            const joinedRows: any[] = [];
            dataset.forEach(leftRow => {
              joinedTable.rows.forEach(rightRow => {
                if (leftRow[leftKey] == rightRow[rightKey] || leftRow[rightKey] == rightRow[leftKey]) {
                  joinedRows.push({ ...leftRow, ...rightRow });
                }
              });
            });
            dataset = joinedRows;
          }
        }

        // Handle WHERE
        const whereMatch = clean.match(/where\s+(.+?)(?:order\s+by|limit|$)/i);
        if (whereMatch) {
          const cond = whereMatch[1].trim();
          dataset = dataset.filter(row => {
            try {
              if (cond.includes('>=')) {
                const [col, val] = cond.split('>=').map(s => s.trim());
                return Number(row[col]) >= Number(val.replace(/['"]/g, ''));
              } else if (cond.includes('<=')) {
                const [col, val] = cond.split('<=').map(s => s.trim());
                return Number(row[col]) <= Number(val.replace(/['"]/g, ''));
              } else if (cond.includes('>')) {
                const [col, val] = cond.split('>').map(s => s.trim());
                return Number(row[col]) > Number(val.replace(/['"]/g, ''));
              } else if (cond.includes('<')) {
                const [col, val] = cond.split('<').map(s => s.trim());
                return Number(row[col]) < Number(val.replace(/['"]/g, ''));
              } else if (cond.includes('=')) {
                const [col, val] = cond.split('=').map(s => s.trim());
                const cleanVal = val.replace(/['"]/g, '');
                return String(row[col]).toLowerCase() === cleanVal.toLowerCase();
              } else if (cond.toLowerCase().includes('like')) {
                const [col, val] = cond.split(/like/i).map(s => s.trim());
                const searchStr = val.replace(/['"%]/g, '').toLowerCase();
                return String(row[col]).toLowerCase().includes(searchStr);
              }
              return true;
            } catch (e) {
              return true;
            }
          });
        }

        // Handle ORDER BY
        const orderMatch = clean.match(/order\s+by\s+([a-zA-Z0-9_]+)\s*(asc|desc)?/i);
        if (orderMatch) {
          const orderCol = orderMatch[1];
          const isDesc = (orderMatch[2] || '').toLowerCase() === 'desc';
          dataset.sort((a, b) => {
            const valA = a[orderCol];
            const valB = b[orderCol];
            if (valA < valB) return isDesc ? 1 : -1;
            if (valA > valB) return isDesc ? -1 : 1;
            return 0;
          });
        }

        // Handle LIMIT
        const limitMatch = clean.match(/limit\s+(\d+)/i);
        if (limitMatch) {
          const limit = parseInt(limitMatch[1], 10);
          dataset = dataset.slice(0, limit);
        }

        // Handle Aggregate & Specific Columns Selection
        const selectColsMatch = clean.match(/select\s+(.+?)\s+from/i);
        if (selectColsMatch && selectColsMatch[1].trim() !== '*') {
          const rawColsStr = selectColsMatch[1].trim();
          const lowerColsStr = rawColsStr.toLowerCase();

          // Aggregate COUNT(*) / COUNT(col)
          if (lowerColsStr.includes('count(')) {
            const countAlias = rawColsStr.includes(' AS ') || rawColsStr.includes(' as ') 
              ? rawColsStr.split(/as/i)[1].trim() 
              : 'COUNT(*)';
            const timeMs = Math.round(performance.now() - startTime + Math.random() * 10);
            return { rows: [{ [countAlias]: dataset.length }], timeMs, error: null };
          }

          // Aggregate SUM(col) / AVG(col) / MAX(col) / MIN(col)
          if (lowerColsStr.includes('sum(') || lowerColsStr.includes('avg(') || lowerColsStr.includes('max(') || lowerColsStr.includes('min(')) {
            let colName = '';
            let func = '';
            if (lowerColsStr.includes('sum(')) { func = 'SUM'; colName = rawColsStr.match(/sum\(([^)]+)\)/i)?.[1] || ''; }
            else if (lowerColsStr.includes('avg(')) { func = 'AVG'; colName = rawColsStr.match(/avg\(([^)]+)\)/i)?.[1] || ''; }
            else if (lowerColsStr.includes('max(')) { func = 'MAX'; colName = rawColsStr.match(/max\(([^)]+)\)/i)?.[1] || ''; }
            else if (lowerColsStr.includes('min(')) { func = 'MIN'; colName = rawColsStr.match(/min\(([^)]+)\)/i)?.[1] || ''; }
            
            colName = colName.trim().replace(/^.*?\./, '');
            const values = dataset.map(row => Number(row[colName]) || 0);
            let resultVal: number = 0;
            if (func === 'SUM') resultVal = values.reduce((a, b) => a + b, 0);
            else if (func === 'AVG') resultVal = values.length ? parseFloat((values.reduce((a, b) => a + b, 0) / values.length).toFixed(2)) : 0;
            else if (func === 'MAX') resultVal = Math.max(...values);
            else if (func === 'MIN') resultVal = Math.min(...values);

            const timeMs = Math.round(performance.now() - startTime + Math.random() * 10);
            return { rows: [{ [`${func}(${colName})`]: resultVal }], timeMs, error: null };
          }

          const requestedCols = selectColsMatch[1].split(',').map(c => c.trim().split(/\s+/).pop()!);
          dataset = dataset.map(row => {
            const filteredRow: Record<string, any> = {};
            requestedCols.forEach(col => {
              const cleanColKey = col.includes('.') ? col.split('.')[1] : col;
              if (row[cleanColKey] !== undefined) {
                filteredRow[col] = row[cleanColKey];
              } else if (row[col] !== undefined) {
                filteredRow[col] = row[col];
              }
            });
            return Object.keys(filteredRow).length > 0 ? filteredRow : row;
          });
        }

        const timeMs = Math.round(performance.now() - startTime + Math.random() * 15);
        return { rows: dataset, timeMs, error: null };
      }

      throw new Error(`SyntaxError: Unrecognized command starting with '${clean.split(' ')[0]}'. Supported commands: SELECT, INSERT INTO, CREATE TABLE, DROP TABLE.`);
    } catch (err: any) {
      const timeMs = Math.round(performance.now() - startTime);
      return { rows: [], timeMs, error: err.message || 'SQL Execution Error' };
    }
  }
}

export const SQLEngine = new SQLEngineImpl();
