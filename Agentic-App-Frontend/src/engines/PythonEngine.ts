// Pure JavaScript Python & JS Execution Engine with Python Built-ins and f-string support
export interface ExecutionResult {
  output: string;
  error: string | null;
  logs: string[];
}

export class PythonEngine {
  public static executePython(code: string): ExecutionResult {
    const logs: string[] = [];
    let error: string | null = null;

    try {
      const lines = code.split('\n');
      
      // Mock python print function
      const print = (...args: any[]) => {
        const formatted = args.map(a => {
          if (typeof a === 'object' && a !== null) {
            if ('__pytype__' in a) {
              return `<class '${a.__pytype__}'>`;
            }
            return JSON.stringify(a, null, 2);
          }
          return String(a);
        }).join(' ');
        logs.push(formatted);
      };

      // Built-in Python type() helper
      const type = (val: any) => {
        if (typeof val === 'number') {
          return Number.isInteger(val) ? { __pytype__: 'int' } : { __pytype__: 'float' };
        }
        if (typeof val === 'string') return { __pytype__: 'str' };
        if (typeof val === 'boolean') return { __pytype__: 'bool' };
        if (Array.isArray(val)) return { __pytype__: 'list' };
        if (val === null || val === undefined) return { __pytype__: 'NoneType' };
        if (typeof val === 'object') return { __pytype__: 'dict' };
        return { __pytype__: typeof val };
      };

      // Built-in Python helpers
      const len = (val: any) => (val && val.length !== undefined ? val.length : 0);
      const str = (val: any) => String(val);
      const int = (val: any) => parseInt(val, 10);
      const float = (val: any) => parseFloat(val);
      const list = (val: any) => (Array.isArray(val) ? val : Array.from(val || []));

      let jsCode = '';

      for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        
        // Ignore empty lines and comments
        if (!line.trim() || line.trim().startsWith('#')) {
          continue;
        }

        // Replace Python f-strings: f"Hello {name}" -> `Hello ${name}`
        line = line.replace(/f(["'])(.*?)\1/g, (_match, _quote, content) => {
          const jsContent = content.replace(/\{([^}]+)\}/g, '${$1}');
          return '`' + jsContent + '`';
        });

        // Replace python True/False/None
        line = line.replace(/\bTrue\b/g, 'true')
                   .replace(/\bFalse\b/g, 'false')
                   .replace(/\bNone\b/g, 'null');

        // Replace Python def function syntax
        if (line.trim().startsWith('def ')) {
          line = line.replace(/def\s+([a-zA-Z0-9_]+)\s*\((.*?)\)\s*:/, 'function $1($2) {');
        }
        // Replace Python if/elif/else syntax
        else if (line.trim().startsWith('if ') && line.trim().endsWith(':')) {
          line = line.replace(/if\s+(.*?):/, 'if ($1) {');
        } else if (line.trim().startsWith('elif ') && line.trim().endsWith(':')) {
          line = line.replace(/elif\s+(.*?):/, '} else if ($1) {');
        } else if (line.trim().startsWith('else:')) {
          line = line.replace(/else:/, '} else {');
        }
        // Replace Python for loop: for i in range(n):
        else if (line.trim().startsWith('for ') && line.includes('in range(')) {
          const match = line.match(/for\s+([a-zA-Z0-9_]+)\s+in\s+range\((.*?)\):/);
          if (match) {
            const varName = match[1];
            const rangeArgs = match[2].split(',').map(s => s.trim());
            let start = '0', end = rangeArgs[0], step = '1';
            if (rangeArgs.length === 2) {
              start = rangeArgs[0];
              end = rangeArgs[1];
            } else if (rangeArgs.length === 3) {
              start = rangeArgs[0];
              end = rangeArgs[1];
              step = rangeArgs[2];
            }
            line = `for (let ${varName} = ${start}; ${varName} < ${end}; ${varName} += ${step}) {`;
          }
        } else if (line.trim().startsWith('for ') && line.trim().endsWith(':')) {
          const match = line.match(/for\s+([a-zA-Z0-9_]+)\s+in\s+(.*?):/);
          if (match) {
            line = `for (let ${match[1]} of ${match[2]}) {`;
          }
        }
        // Replace Python while loop
        else if (line.trim().startsWith('while ') && line.trim().endsWith(':')) {
          line = line.replace(/while\s+(.*?):/, 'while ($1) {');
        }
        // Convert top-level Python variable assignment to var declaration if not already declared
        else if (/^[a-zA-Z_][a-zA-Z0-9_]*\s*=\s*/.test(line.trim())) {
          line = 'var ' + line.trim();
        }

        jsCode += line + '\n';
      }

      // Automatically append closing braces if needed
      const openBraces = (jsCode.match(/\{/g) || []).length;
      const closeBraces = (jsCode.match(/\}/g) || []).length;
      for (let b = 0; b < openBraces - closeBraces; b++) {
        jsCode += '}\n';
      }

      // Execute inside Function context with built-in functions
      const executor = new Function('print', 'type', 'len', 'str', 'int', 'float', 'list', jsCode);
      executor(print, type, len, str, int, float, list);

    } catch (err: any) {
      error = err.message || String(err);
      if (error?.includes('is not defined')) {
        error = `NameError: ${error}`;
      } else if (error?.includes('Unexpected token')) {
        error = `SyntaxError: invalid syntax (${error})`;
      }
    }

    return {
      output: logs.join('\n'),
      error,
      logs
    };
  }

  public static executeJS(code: string): ExecutionResult {
    const logs: string[] = [];
    let error: string | null = null;

    const originalLog = console.log;
    try {
      console.log = (...args: any[]) => {
        logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
      };
      const fn = new Function(code);
      fn();
    } catch (err: any) {
      error = err.message || String(err);
    } finally {
      console.log = originalLog;
    }

    return {
      output: logs.join('\n'),
      error,
      logs
    };
  }
}
