import { useLearningStore } from '../store/useLearningStore';
import { WorkspaceManager } from '../services/WorkspaceManager';

export interface LinuxFileNode {
  name: string;
  type: 'file' | 'dir';
  content?: string;
  permissions: string;
  owner: string;
  group: string;
  size: number;
  modified: string;
  children?: Record<string, LinuxFileNode>;
}

export interface CommandExecutionResult {
  output: string;
  newCwd: string;
  shouldClear?: boolean;
}

const MANUAL_DB: Record<string, { summary: string; description: string }> = {
  grep: {
    summary: 'grep (1) - print lines that match patterns',
    description: 'grep searches for PATTERN in each FILE. A PATTERN is a regular expression. By default, grep prints the matching lines.'
  },
  ls: {
    summary: 'ls (1) - list directory contents',
    description: 'List information about the FILEs (the current directory by default). Sort entries alphabetically if none of -cftuvSUX nor --sort is specified.'
  },
  pwd: {
    summary: 'pwd (1) - print name of current/working directory',
    description: 'Print the full filename of the current working directory.'
  },
  cat: {
    summary: 'cat (1) - concatenate files and print on the standard output',
    description: 'Concatenate FILE(s) to standard output. With no FILE, or when FILE is -, read standard input.'
  },
  find: {
    summary: 'find (1) - search for files in a directory hierarchy',
    description: 'find searches the directory tree rooted at each given file name by evaluating the given expression from left to right.'
  },
  which: {
    summary: 'which (1) - locate a command',
    description: 'which returns the pathnames of the files (or links) which would be executed in the current environment.'
  },
  chmod: {
    summary: 'chmod (1) - change file mode bits',
    description: 'chmod changes the file mode bits of each given file according to mode, which can be either a symbolic representation of changes to make, or an octal number.'
  },
  chown: {
    summary: 'chown (1) - change file owner and group',
    description: 'chown changes the user and/or group ownership of each given file.'
  },
  man: {
    summary: 'man (1) - an interface to the system reference manuals',
    description: 'man is the system\'s manual viewer. Each page argument given to man is normally the name of a program, utility or function.'
  },
  ps: {
    summary: 'ps (1) - report a snapshot of the current processes',
    description: 'ps displays information about a selection of the active processes. If you want a repetitive update of the selection and the displayed information, use top(1) instead.'
  },
  echo: {
    summary: 'echo (1) - display a line of text',
    description: 'echo writes any specified OPERAND(s) to standard output, separated by single blank characters and followed by a newline.'
  },
  head: {
    summary: 'head (1) - output the first part of files',
    description: 'Print the first 10 lines of each FILE to standard output. With more than one FILE, precede each with a header giving the file name.'
  },
  tail: {
    summary: 'tail (1) - output the last part of files',
    description: 'Print the last 10 lines of each FILE to standard output. With more than one FILE, precede each with a header giving the file name.'
  },
  sort: {
    summary: 'sort (1) - sort lines of text files',
    description: 'Write sorted concatenation of all FILE(s) to standard output.'
  },
  uniq: {
    summary: 'uniq (1) - report or omit repeated lines',
    description: 'Filter adjacent matching lines from INPUT (or standard input), writing to OUTPUT (or standard output).'
  },
  wc: {
    summary: 'wc (1) - print newline, word, and byte counts for each file',
    description: 'Print newline, word, and byte counts for each FILE, and a total line if more than one FILE is specified.'
  },
  mkdir: {
    summary: 'mkdir (1) - make directories',
    description: 'Create the DIRECTORY(ies), if they do not already exist.'
  },
  rm: {
    summary: 'rm (1) - remove files or directories',
    description: 'rm removes each specified file. By default, it does not remove directories.'
  },
  touch: {
    summary: 'touch (1) - change file timestamps',
    description: 'Update the access and modification times of each FILE to the current time. A FILE argument that does not exist is created empty.'
  },
  git: {
    summary: 'git (1) - the stupid content tracker',
    description: 'Git is a fast, scalable, distributed revision control system with an unusually rich command set that provides both high-level operations and full access to internals.'
  },
  cd: {
    summary: 'cd (1) - change working directory',
    description: 'Change the current working directory to DIR.'
  },
  whoami: {
    summary: 'whoami (1) - print effective user name',
    description: 'Print the user name associated with the current effective user ID.'
  },
  uname: {
    summary: 'uname (1) - print system information',
    description: 'Print certain system information. With no OPTION, same as -s.'
  }
};

class LinuxEngineClass {
  private cwd: string = '/home/student/workspace';
  private history: string[] = [];
  private rootFS!: LinuxFileNode;

  constructor() {
    this.resetFS();
  }

  public resetFS() {
    this.cwd = '/home/student/workspace';
    this.rootFS = {
      name: '/',
      type: 'dir',
      permissions: 'drwxr-xr-x',
      owner: 'root',
      group: 'root',
      size: 4096,
      modified: 'Aug 08 09:00',
      children: {
        home: {
          name: 'home',
          type: 'dir',
          permissions: 'drwxr-xr-x',
          owner: 'root',
          group: 'root',
          size: 4096,
          modified: 'Aug 08 09:00',
          children: {
            student: {
              name: 'student',
              type: 'dir',
              permissions: 'drwxr-xr-x',
              owner: 'student',
              group: 'student',
              size: 4096,
              modified: 'Aug 08 09:30',
              children: {
                projects: {
                  name: 'projects',
                  type: 'dir',
                  permissions: 'drwxr-xr-x',
                  owner: 'student',
                  group: 'student',
                  size: 4096,
                  modified: 'Aug 08 09:15',
                  children: {
                    'main.py': {
                      name: 'main.py',
                      type: 'file',
                      content: "# Python Linux Demo\nprint('Hello AgenEra Linux Sandbox!')\nfor i in range(5):\n    print(f'Count: {i}')\n",
                      permissions: '-rw-r--r--',
                      owner: 'student',
                      group: 'student',
                      size: 98,
                      modified: 'Aug 08 09:10'
                    },
                    'app.js': {
                      name: 'app.js',
                      type: 'file',
                      content: "// Node.js Server\nconst http = require('http');\nconsole.log('Server started on port 3000');\n",
                      permissions: '-rw-r--r--',
                      owner: 'student',
                      group: 'student',
                      size: 85,
                      modified: 'Aug 08 09:12'
                    }
                  }
                },
                notes: {
                  name: 'notes',
                  type: 'dir',
                  permissions: 'drwxr-xr-x',
                  owner: 'student',
                  group: 'student',
                  size: 4096,
                  modified: 'Aug 08 09:20',
                  children: {
                    'linux_commands.txt': {
                      name: 'linux_commands.txt',
                      type: 'file',
                      content: "grep: search for matching patterns in text files\ncat: concatenate files and print on standard output\npwd: print name of current/working directory\nchmod: change file mode bits\nwhatis: display one-line manual page descriptions\n",
                      permissions: '-rw-r--r--',
                      owner: 'student',
                      group: 'student',
                      size: 210,
                      modified: 'Aug 08 09:18'
                    },
                    'todo.txt': {
                      name: 'todo.txt',
                      type: 'file',
                      content: "1. Learn Linux grep command & pattern matching\n2. Master piping with grep (| grep)\n3. Practice file permissions with chmod\n4. Complete AgenEra Linux Mission\n",
                      permissions: '-rw-r--r--',
                      owner: 'student',
                      group: 'student',
                      size: 165,
                      modified: 'Aug 08 09:22'
                    }
                  }
                },
                'script.sh': {
                  name: 'script.sh',
                  type: 'file',
                  content: "#!/bin/bash\necho 'Running AgenEra bash automation script...'\necho 'Current User: ' $(whoami)\n",
                  permissions: '-rwxr-xr-x',
                  owner: 'student',
                  group: 'student',
                  size: 110,
                  modified: 'Aug 08 09:25'
                },
                'README.md': {
                  name: 'README.md',
                  type: 'file',
                  content: "# AgenEra Ubuntu Linux Learning Environment\nWelcome to your isolated Linux Bash terminal. You can run all standard commands:\n- whatis grep\n- ls -la\n- cat notes/todo.txt\n- grep 'Linux' notes/todo.txt\n",
                  permissions: '-rw-r--r--',
                  owner: 'student',
                  group: 'student',
                  size: 215,
                  modified: 'Aug 08 09:00'
                },
                day8: {
                  name: 'day8',
                  type: 'dir',
                  permissions: 'drwxr-xr-x',
                  owner: 'student',
                  group: 'student',
                  size: 4096,
                  modified: 'Aug 08 09:30',
                  children: {
                    project: {
                      name: 'project',
                      type: 'dir',
                      permissions: 'drwxr-xr-x',
                      owner: 'student',
                      group: 'student',
                      size: 4096,
                      modified: 'Aug 08 09:30',
                      children: {}
                    }
                  }
                }
              }
            }
          }
        }
      }
    };
  }

  private getOrCreateDir(parent: LinuxFileNode, name: string): LinuxFileNode {
    if (!parent.children) parent.children = {};
    if (!parent.children[name]) {
      parent.children[name] = {
        name: name,
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'student',
        group: 'student',
        size: 4096,
        modified: 'Aug 08 09:30',
        children: {}
      };
    }
    return parent.children[name];
  }

  private syncProjectFS() {
    const studentHome = this.getNodeAtPath('/home/student');
    if (!studentHome) return;
    
    let workspaceNode = studentHome.children?.['workspace'];
    if (!workspaceNode) {
        workspaceNode = this.getOrCreateDir(studentHome, 'workspace');
    }
    
    // Clear out workspace to rebuild from store
    workspaceNode.children = {};
    
    const files = useLearningStore.getState().files;
    files.forEach(f => {
      const isFolder = f.name.endsWith('/');
      const cleanName = isFolder ? f.name.slice(0, -1) : f.name;
      const parts = cleanName.split('/');
      const fileName = parts.pop()!;
      
      let curr = workspaceNode!;
      for (const dir of parts) {
        curr = this.getOrCreateDir(curr, dir);
      }
      
      if (isFolder) {
        this.getOrCreateDir(curr, fileName);
      } else {
        if (!curr.children) curr.children = {};
        curr.children[fileName] = {
          name: fileName,
          type: 'file',
          content: f.code,
          permissions: '-rw-r--r--',
          owner: 'student',
          group: 'student',
          size: f.code.length,
          modified: 'Aug 08 10:00'
        };
      }
    });
  }

  private getAllFilesInNode(node: LinuxFileNode, pathPrefix: string = ''): {name: string, code: string}[] {
    let result: {name: string, code: string}[] = [];
    if (!node.children) return result;
    
    for (const key of Object.keys(node.children)) {
      const child = node.children[key];
      const fullPath = pathPrefix ? `${pathPrefix}/${key}` : key;
      if (child.type === 'file') {
        result.push({ name: fullPath, code: child.content || '' });
      } else if (child.type === 'dir') {
        result = result.concat(this.getAllFilesInNode(child, fullPath));
      }
    }
    return result;
  }

  private persistProjectFS() {
    const workspaceNode = this.getNodeAtPath('/home/student/workspace');
    if (workspaceNode) {
      const store = useLearningStore.getState();
      const projectFiles = this.getAllFilesInNode(workspaceNode);
      store.setFiles(projectFiles);
    }
  }

  public getCwd(): string {
    return this.cwd;
  }

  public getFilesystemTree(): LinuxFileNode {
    return this.rootFS;
  }

  public autocomplete(prefix: string): string[] {
    this.syncProjectFS();
    const trimmed = prefix.trim();
    if (!trimmed) return [];

    const parts = trimmed.split(/\s+/);
    if (parts.length === 1) {
      const cmdPrefix = parts[0].toLowerCase();
      return Object.keys(MANUAL_DB).filter(c => c.startsWith(cmdPrefix));
    } else {
      const pathPrefix = parts[parts.length - 1];
      const parentNode = this.getNodeAtPath(pathPrefix.includes('/') ? pathPrefix.substring(0, pathPrefix.lastIndexOf('/')) : '.');
      if (parentNode && parentNode.children) {
        const filePrefix = pathPrefix.includes('/') ? pathPrefix.substring(pathPrefix.lastIndexOf('/') + 1) : pathPrefix;
        return Object.keys(parentNode.children).filter(k => k.startsWith(filePrefix));
      }
    }
    return [];
  }

  public async executeCommand(command: string): Promise<CommandExecutionResult> {
    if (!command.trim()) return { output: '', newCwd: this.cwd };
    
    // Sync with frontend state before executing to ensure tree is up-to-date
    this.syncProjectFS();
    
    this.history.push(command);
    if (this.history.length > 50) this.history.shift();
    let cmdToRun = command;
    let redirectFile = '';
    let append = false;

    if (cmdToRun.includes('>>')) {
      const parts = cmdToRun.split('>>');
      cmdToRun = parts[0].trim();
      redirectFile = parts[1].trim();
      append = true;
    } else if (cmdToRun.includes('>')) {
      const parts = cmdToRun.split('>');
      cmdToRun = parts[0].trim();
      redirectFile = parts[1].trim();
    }

    let result: CommandExecutionResult;

    // Support piping e.g. "cat notes/todo.txt | grep Linux"
    if (cmdToRun.includes('|')) {
      const parts = cmdToRun.split('|').map(p => p.trim());
      let pipedInput = '';

      for (let i = 0; i < parts.length; i++) {
        const subCmd = parts[i];
        if (i === 0) {
          const res = await this.executeSingleCommand(subCmd);
          pipedInput = res.output;
        } else {
          // Pipe into subCmd e.g. "grep Linux"
          pipedInput = await this.executePipedCommand(subCmd, pipedInput);
        }
      }
      result = { output: pipedInput, newCwd: this.cwd };
    } else {
      result = await this.executeSingleCommand(cmdToRun);
    }

    if (redirectFile && !(result as any).error) {
      await this.writeFile(redirectFile, result.output, append);
      result.output = '';
    }

    // Removed persistProjectFS since we are directly mutating backend
    return result;
  }

  private async writeFile(filePath: string, content: string, append: boolean) {
    const fullPath = this.resolvePath(filePath);
    const relPath = fullPath.replace('/home/student/workspace', '').replace(/^\//, '');
    const subjectId = new URLSearchParams(window.location.search).get('subject') || 'python';
    WorkspaceManager.setWorkspaceScope(subjectId);
    
    if (append) {
      // Need to read existing content if appending
      // For MVP, we might just fetch the file from state
      const stateFiles = useLearningStore.getState().files;
      const existing = stateFiles.find(f => f.name === relPath);
      const newContent = existing ? (existing.code + '\n' + content) : content;
      await WorkspaceManager.saveFile(relPath, newContent);
    } else {
      await WorkspaceManager.saveFile(relPath, content);
    }
    await useLearningStore.getState().refreshWorkspace();
  }

  private async executePipedCommand(cmdStr: string, inputData: string): Promise<string> {
    const tokens = cmdStr.split(/\s+/);
    const cmd = tokens[0];

    if (cmd === 'grep') {
      const pattern = tokens[1]?.replace(/^["']|["']$/g, '');
      if (!pattern) return inputData;

      const lines = inputData.split('\n');
      const matched = lines.filter(l => l.toLowerCase().includes(pattern.toLowerCase()));
      return matched.join('\n');
    }

    if (cmd === 'wc') {
      const lines = inputData.split('\n').filter(l => l.length > 0);
      const words = inputData.split(/\s+/).filter(w => w.length > 0);
      return `  ${lines.length}  ${words.length}  ${inputData.length}`;
    }

    if (cmd === 'sort') {
      const lines = inputData.split('\n').filter(l => l.length > 0);
      return lines.sort().join('\n');
    }

    if (cmd === 'head') {
      const n = parseInt(tokens[2] || '10', 10);
      return inputData.split('\n').slice(0, n).join('\n');
    }

    if (cmd === 'tail') {
      const n = parseInt(tokens[2] || '10', 10);
      const lines = inputData.split('\n');
      return lines.slice(Math.max(0, lines.length - n)).join('\n');
    }

    return inputData;
  }

  private async executeSingleCommand(cmdStr: string): Promise<CommandExecutionResult> {
    const tokens = cmdStr.split(/\s+/);
    const cmd = tokens[0];
    const args = tokens.slice(1);

    switch (cmd) {
      case 'clear':
        return { output: '', newCwd: this.cwd, shouldClear: true };

      case 'pwd':
        return { output: this.cwd, newCwd: this.cwd };

      case 'whoami':
        return { output: 'student', newCwd: this.cwd };

      case 'uname':
        if (args.includes('-a')) {
          return { output: 'Linux codedex-ubuntu 5.15.0-generic #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux', newCwd: this.cwd };
        }
        return { output: 'Linux', newCwd: this.cwd };

      case 'whatis': {
        const target = args[0]?.toLowerCase();
        if (!target) {
          return { output: 'whatis: what do you want to whatis?', newCwd: this.cwd };
        }
        const entry = MANUAL_DB[target];
        if (entry) {
          return { output: `\x1b[1;32m${entry.summary}\x1b[0m`, newCwd: this.cwd };
        }
        return { output: `\x1b[31m${target}: nothing appropriate.\x1b[0m`, newCwd: this.cwd };
      }

      case 'man': {
        const target = args[0]?.toLowerCase();
        if (!target) {
          return { output: 'What manual page do you want?', newCwd: this.cwd };
        }
        const entry = MANUAL_DB[target];
        if (entry) {
          return {
            output: `\x1b[1;36mNAME\x1b[0m\n    ${entry.summary}\n\n\x1b[1;36mSYNOPSIS\x1b[0m\n    ${target} [OPTION...] [FILE...]\n\n\x1b[1;36mDESCRIPTION\x1b[0m\n    ${entry.description}`,
            newCwd: this.cwd
          };
        }
        return { output: `No manual entry for ${target}`, newCwd: this.cwd };
      }

      case 'ls': {
        const node = this.getNodeAtPath(args.find(a => !a.startsWith('-')) || '.');
        if (!node) {
          return { output: `ls: cannot access '${args[0]}': No such file or directory`, newCwd: this.cwd };
        }
        if (node.type === 'file') {
          return { output: node.name, newCwd: this.cwd };
        }

        const isLong = args.includes('-la') || args.includes('-l') || args.includes('-a');
        if (node.children) {
          const names = Object.keys(node.children);
          if (isLong) {
            const lines: string[] = ['total 32'];
            lines.push(`drwxr-xr-x 2 student student 4096 Aug 08 09:00 .`);
            lines.push(`drwxr-xr-x 4 root    root    4096 Aug 08 09:00 ..`);
            names.forEach(name => {
              const child = node.children![name];
              const isDir = child.type === 'dir';
              const colName = isDir ? `\x1b[1;34m${name}\x1b[0m` : `\x1b[32m${name}\x1b[0m`;
              lines.push(`${child.permissions} 1 ${child.owner} ${child.group} ${String(child.size).padStart(5, ' ')} ${child.modified} ${colName}`);
            });
            return { output: lines.join('\n'), newCwd: this.cwd };
          } else {
            const formatted = names.map(name => {
              const child = node.children![name];
              return child.type === 'dir' ? `\x1b[1;34m${name}\x1b[0m` : name;
            });
            return { output: formatted.join('  '), newCwd: this.cwd };
          }
        }
        return { output: '', newCwd: this.cwd };
      }

      case 'cd': {
        const targetPath = args[0] || '~/workspace';
        let dest = targetPath;
        if (dest === '~') dest = '/home/student';
        if (dest === '~/workspace') dest = '/home/student/workspace';
        if (dest === '..') {
          const parts = this.cwd.split('/').filter(Boolean);
          parts.pop();
          dest = '/' + parts.join('/');
          if (!dest) dest = '/';
        }

        const node = this.getNodeAtPath(dest);
        if (!node) {
          return { output: `bash: cd: ${targetPath}: No such file or directory`, newCwd: this.cwd };
        }
        if (node.type !== 'dir') {
          return { output: `bash: cd: ${targetPath}: Not a directory`, newCwd: this.cwd };
        }

        this.cwd = this.resolvePath(dest);
        return { output: '', newCwd: this.cwd };
      }

      case 'cat': {
        const filePath = args[0];
        if (!filePath) {
          return { output: 'cat: missing file operand', newCwd: this.cwd };
        }
        const node = this.getNodeAtPath(filePath);
        if (!node) {
          return { output: `cat: ${filePath}: No such file or directory`, newCwd: this.cwd };
        }
        if (node.type === 'dir') {
          return { output: `cat: ${filePath}: Is a directory`, newCwd: this.cwd };
        }
        return { output: node.content || '', newCwd: this.cwd };
      }

      case 'grep': {
        const pattern = args[0]?.replace(/^["']|["']$/g, '');
        const filePath = args[1];
        if (!pattern) {
          return { output: 'Usage: grep [OPTION]... PATTERN [FILE]...', newCwd: this.cwd };
        }
        if (!filePath) {
          return { output: `grep: missing file argument`, newCwd: this.cwd };
        }
        const node = this.getNodeAtPath(filePath);
        if (!node) {
          return { output: `grep: ${filePath}: No such file or directory`, newCwd: this.cwd };
        }
        if (node.type === 'dir') {
          return { output: `grep: ${filePath}: Is a directory`, newCwd: this.cwd };
        }

        const lines = (node.content || '').split('\n');
        const matched = lines.filter(l => l.toLowerCase().includes(pattern.toLowerCase()));
        if (matched.length === 0) {
          return { output: '', newCwd: this.cwd };
        }
        const highlighted = matched.map(line => {
          const regex = new RegExp(`(${pattern})`, 'gi');
          return line.replace(regex, '\x1b[1;31m$1\x1b[0m');
        });
        return { output: highlighted.join('\n'), newCwd: this.cwd };
      }

      case 'echo': {
        const text = args.join(' ').replace(/^["']|["']$/g, '');
        return { output: text, newCwd: this.cwd };
      }

      case 'which': {
        const target = args[0];
        if (target && MANUAL_DB[target]) {
          return { output: `/usr/bin/${target}`, newCwd: this.cwd };
        }
        return { output: '', newCwd: this.cwd };
      }

      case 'ps': {
        return {
          output: `PID TTY          TIME CMD\n 101 pts/0    00:00:00 bash\n 245 pts/0    00:00:00 python3\n 312 pts/0    00:00:00 ps`,
          newCwd: this.cwd
        };
      }

      case 'history': {
        const formatted = this.history.map((c, idx) => `  ${idx + 1}  ${c}`).join('\n');
        return { output: formatted, newCwd: this.cwd };
      }

      case 'mkdir': {
        const dirName = args[0];
        if (!dirName) return { output: 'mkdir: missing operand', newCwd: this.cwd };
        const fullPath = this.resolvePath(dirName);
        const relPath = fullPath.replace('/home/student/workspace', '').replace(/^\//, '');
        const subjectId = new URLSearchParams(window.location.search).get('subject') || 'python';
        WorkspaceManager.setWorkspaceScope(subjectId);
        await WorkspaceManager.createFolder(relPath);
        await useLearningStore.getState().refreshWorkspace();
        return { output: '', newCwd: this.cwd };
      }

      case 'rm': {
        const fileName = args[0];
        if (!fileName) return { output: 'rm: missing operand', newCwd: this.cwd };
        const fullPath = this.resolvePath(fileName);
        const relPath = fullPath.replace('/home/student/workspace', '').replace(/^\//, '');
        const subjectId = new URLSearchParams(window.location.search).get('subject') || 'python';
        WorkspaceManager.setWorkspaceScope(subjectId);
        await WorkspaceManager.deleteFile(relPath);
        await useLearningStore.getState().refreshWorkspace();
        return { output: '', newCwd: this.cwd };
      }

      case 'touch': {
        const fileName = args[0];
        if (!fileName) return { output: 'touch: missing file operand', newCwd: this.cwd };
        const fullPath = this.resolvePath(fileName);
        const relPath = fullPath.replace('/home/student/workspace', '').replace(/^\//, '');
        const subjectId = new URLSearchParams(window.location.search).get('subject') || 'python';
        WorkspaceManager.setWorkspaceScope(subjectId);
        await WorkspaceManager.saveFile(relPath, '');
        await useLearningStore.getState().refreshWorkspace();
        return { output: '', newCwd: this.cwd };
      }

      default:
        return {
          output: `bash: ${cmd}: command not found. Type 'whatis grep' or 'ls' to explore.`,
          newCwd: this.cwd
        };
    }
  }

  private resolvePath(target: string): string {
    if (target.startsWith('/')) return target;
    if (target === '~') return '/home/student';
    if (target === '~/workspace') return '/home/student/workspace';

    const parts = this.cwd.split('/').concat(target.split('/')).filter(Boolean);
    const resolved: string[] = [];
    for (const p of parts) {
      if (p === '.') continue;
      if (p === '..') {
        resolved.pop();
      } else {
        resolved.push(p);
      }
    }
    return '/' + resolved.join('/');
  }

  private getNodeAtPath(targetPath: string): LinuxFileNode | null {
    const fullPath = this.resolvePath(targetPath);
    if (fullPath === '/') return this.rootFS;

    const parts = fullPath.split('/').filter(Boolean);
    let curr: LinuxFileNode = this.rootFS;

    for (const p of parts) {
      if (!curr.children || !curr.children[p]) {
        return null;
      }
      curr = curr.children[p];
    }
    return curr;
  }
}

export const LinuxEngine = new LinuxEngineClass();
