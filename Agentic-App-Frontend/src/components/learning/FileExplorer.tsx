import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Folder, FolderOpen, FileText, FileCode, FilePlus, FolderPlus, Trash2 } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

// Helper to build a tree from flat file paths
type TreeNode = {
  name: string;
  path: string;
  type: 'file' | 'folder';
  children?: Record<string, TreeNode>;
  fileIndex?: number;
};

interface FileExplorerProps {
  isExplorerOpen?: boolean;
  setIsExplorerOpen?: (val: boolean) => void;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({ isExplorerOpen = true }) => {
  const { files, setFiles, activeFileIndex, setActiveFileIndex } = useLearningStore();
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({ root: true });
  const [isHovering, setIsHovering] = useState<string | null>(null);
  
  // Inline creation state
  const [creatingItem, setCreatingItem] = useState<{ type: 'file' | 'folder', path: string } | null>(null);
  const [newItemName, setNewItemName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Drag and drop state
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [dragOverItem, setDragOverItem] = useState<string | null>(null);

  useEffect(() => {
    if (creatingItem && inputRef.current) {
      inputRef.current.focus();
    }
  }, [creatingItem]);

  const tree = useMemo(() => {
    const root: TreeNode = { name: 'root', path: '', type: 'folder', children: {} };
    
    files.forEach((file, index) => {
      const parts = file.name.split('/');
      let current = root;
      
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        // If it's the last part and doesn't end with a trailing slash, it's a file
        const isFile = i === parts.length - 1 && !file.name.endsWith('/');
        const currentPath = parts.slice(0, i + 1).join('/');
        
        if (!current.children) current.children = {};
        
        if (!current.children[part] && part !== '') {
          current.children[part] = {
            name: part,
            path: currentPath,
            type: isFile ? 'file' : 'folder',
            ...(isFile ? { fileIndex: index } : { children: {} })
          };
        }
        current = current.children[part] || current;
      }
    });
    return root;
  }, [files]);

  const toggleFolder = (path: string) => {
    setExpandedFolders(prev => ({ ...prev, [path]: !prev[path] }));
  };

  const submitCreate = async () => {
    if (!creatingItem || !newItemName.trim()) {
      setCreatingItem(null);
      setNewItemName('');
      return;
    }

    const name = newItemName.trim();
    const folderPath = creatingItem.path;
    let fullPath = folderPath ? `${folderPath}/${name}` : name;
    
    if (creatingItem.type === 'folder') {
      fullPath += '/'; // trailing slash denotes empty folder
    }

    if (files.some(f => f.name === fullPath)) {
      alert('Item already exists!');
      return;
    }
    
    // Save to backend immediately
    const subjectId = new URLSearchParams(window.location.search).get('subject') || 'python';
    try {
      await fetch('http://localhost:8000/api/save-file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId, filename: fullPath, code: '' })
      });
    } catch (e) {
      console.error("Failed to create file on backend", e);
    }

    const newFiles = [...files, { name: fullPath, code: '' }];
    setFiles(newFiles);
    
    if (creatingItem.type === 'file') {
      setActiveFileIndex(newFiles.length - 1);
    }
    
    setExpandedFolders(prev => ({ ...prev, [folderPath || 'root']: true }));
    setCreatingItem(null);
    setNewItemName('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') submitCreate();
    else if (e.key === 'Escape') {
      setCreatingItem(null);
      setNewItemName('');
    }
  };

  const handleDelete = (index: number) => {
    if (!confirm('Are you sure you want to delete this file?')) return;
    const newFiles = [...files];
    newFiles.splice(index, 1);
    if (newFiles.length === 0) newFiles.push({ name: 'main.py', code: '' }); // keep at least one
    setFiles(newFiles);
    
    if (activeFileIndex >= newFiles.length) {
      setActiveFileIndex(newFiles.length - 1);
    } else if (activeFileIndex === index) {
      setActiveFileIndex(Math.max(0, index - 1));
    } else if (activeFileIndex > index) {
      setActiveFileIndex(activeFileIndex - 1);
    }
  };

  // Drag and Drop Logic
  const handleDragStart = (e: React.DragEvent, path: string) => {
    e.stopPropagation();
    setDraggedItem(path);
  };

  const handleDragOver = (e: React.DragEvent, path: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggedItem && draggedItem !== path && !path.startsWith(draggedItem + '/')) {
      setDragOverItem(path);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverItem(null);
  };

  const handleDrop = async (e: React.DragEvent, targetFolderPath: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverItem(null);

    if (!draggedItem) return;

    // Prevent dropping a folder into itself or its children
    if (targetFolderPath === draggedItem || targetFolderPath.startsWith(draggedItem + '/')) {
      setDraggedItem(null);
      return;
    }

    let draggedItemBase = draggedItem;
    const isDraggedFolder = draggedItem.endsWith('/');
    if (isDraggedFolder) {
       draggedItemBase = draggedItem.slice(0, -1);
    }
    const itemName = draggedItemBase.split('/').pop() || '';
    
    let newPrefix = targetFolderPath ? `${targetFolderPath}/${itemName}` : itemName;
    if (isDraggedFolder) {
       newPrefix += '/';
    }
    
    const subjectId = new URLSearchParams(window.location.search).get('subject') || 'python';

    // Move logic: for simplicity in MVP, we save the new items and delete the old
    const newFiles = files.map(f => {
      if (f.name === draggedItem) {
        // save new to backend
        fetch('http://localhost:8000/api/save-file', {
           method: 'POST', headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ subjectId, filename: newPrefix, code: f.code })
        });
        return { ...f, name: newPrefix };
      }
      if (isDraggedFolder && f.name.startsWith(draggedItemBase + '/')) {
         const relativePath = f.name.slice(draggedItemBase.length + 1);
         const newName = `${newPrefix.slice(0, -1)}/${relativePath}`;
         fetch('http://localhost:8000/api/save-file', {
           method: 'POST', headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ subjectId, filename: newName, code: f.code })
         });
         return { ...f, name: newName };
      }
      return f;
    });
    
    // delete old from backend
    try {
      await fetch('http://localhost:8000/api/delete-file', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId, filename: draggedItem })
      });
    } catch(e) {}

    setFiles(newFiles);
    setDraggedItem(null);
    
    if (targetFolderPath) {
      setExpandedFolders(prev => ({ ...prev, [targetFolderPath]: true }));
    }
  };

  const renderTree = (node: TreeNode, depth = 0) => {
    const isRoot = node.name === 'root';
    const children = Object.values(node.children || {}).sort((a, b) => {
      if (a.type === b.type) return a.name.localeCompare(b.name);
      return a.type === 'folder' ? -1 : 1;
    });

    if (isRoot) {
      return (
        <div 
          style={{ flex: 1, minHeight: '100px' }}
          onDragOver={(e) => handleDragOver(e, '')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, '')}
        >
          {children.map(child => renderTree(child, depth))}
          {creatingItem?.path === '' && (
            <div style={{ padding: `6px 10px 6px 10px`, display: 'flex', alignItems: 'center', gap: '6px' }}>
              {creatingItem.type === 'folder' ? <Folder size={14} color="#a855f7" /> : <FileText size={14} color="#a1a1aa" />}
              <input 
                ref={inputRef}
                value={newItemName}
                onChange={e => setNewItemName(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={submitCreate}
                style={{ background: '#181825', border: '1px solid #a855f7', color: '#fff', outline: 'none', width: '100%', fontSize: '0.85rem', padding: '2px 4px' }}
              />
            </div>
          )}
        </div>
      );
    }

    const isExpanded = expandedFolders[node.path];
    const isActive = node.type === 'file' && node.fileIndex === activeFileIndex;
    const isDropTarget = dragOverItem === node.path && node.type === 'folder';

    const actualPathForDrag = node.type === 'folder' ? node.path + '/' : node.path;

    return (
      <div key={node.path}>
        <div 
          draggable
          onDragStart={(e) => handleDragStart(e, actualPathForDrag)}
          onDragOver={(e) => node.type === 'folder' ? handleDragOver(e, node.path) : undefined}
          onDragLeave={(e) => node.type === 'folder' ? handleDragLeave(e) : undefined}
          onDrop={(e) => node.type === 'folder' ? handleDrop(e, node.path) : undefined}
          onClick={() => {
            if (node.type === 'folder') toggleFolder(node.path);
            else if (node.fileIndex !== undefined) setActiveFileIndex(node.fileIndex);
          }}
          onMouseEnter={() => setIsHovering(node.path)}
          onMouseLeave={() => setIsHovering(null)}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            padding: `6px 10px 6px ${10 + depth * 15}px`,
            cursor: 'pointer',
            background: isDropTarget ? 'rgba(168, 85, 247, 0.3)' : (isActive ? 'rgba(168, 85, 247, 0.15)' : (isHovering === node.path ? 'rgba(255,255,255,0.05)' : 'transparent')),
            color: isActive ? '#fff' : '#a1a1aa',
            fontSize: '0.85rem',
            borderLeft: isActive ? '2px solid #a855f7' : '2px solid transparent',
            transition: 'background 0.2s'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {node.type === 'folder' ? (
              isExpanded ? <FolderOpen size={14} color="#a855f7" /> : <Folder size={14} color="#a855f7" />
            ) : (
              node.name.endsWith('.py') ? <FileCode size={14} color="#3b82f6" /> : (node.name.endsWith('.js') ? <FileCode size={14} color="#eab308" /> : <FileText size={14} color="#10b981" />)
            )}
            <span style={{ userSelect: 'none' }}>{node.name}</span>
          </div>

          {isHovering === node.path && (
            <div style={{ display: 'flex', gap: '4px' }}>
              {node.type === 'folder' && (
                <>
                  <FilePlus 
                    size={14} 
                    color="#a1a1aa" 
                    onClick={(e) => { e.stopPropagation(); setExpandedFolders(p => ({...p, [node.path]: true})); setCreatingItem({ type: 'file', path: node.path }); }}
                    style={{ transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}
                  />
                  <FolderPlus 
                    size={14} 
                    color="#a1a1aa" 
                    onClick={(e) => { e.stopPropagation(); setExpandedFolders(p => ({...p, [node.path]: true})); setCreatingItem({ type: 'folder', path: node.path }); }}
                    style={{ transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}
                  />
                </>
              )}
              {node.type === 'file' && node.fileIndex !== undefined && (
                <Trash2 
                  size={14} 
                  color="#ef4444" 
                  onClick={(e) => { e.stopPropagation(); handleDelete(node.fileIndex!); }}
                  style={{ opacity: 0.7, transition: 'opacity 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
                />
              )}
            </div>
          )}
        </div>
        
        {node.type === 'folder' && isExpanded && (
          <div>
            {children.map(child => renderTree(child, depth + 1))}
            {creatingItem?.path === node.path && (
              <div style={{ padding: `6px 10px 6px ${10 + (depth + 1) * 15}px`, display: 'flex', alignItems: 'center', gap: '6px' }}>
                {creatingItem.type === 'folder' ? <Folder size={14} color="#a855f7" /> : <FileText size={14} color="#a1a1aa" />}
                <input 
                  ref={inputRef}
                  value={newItemName}
                  onChange={e => setNewItemName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onBlur={submitCreate}
                  style={{ background: '#181825', border: '1px solid #a855f7', color: '#fff', outline: 'none', width: '100%', fontSize: '0.85rem', padding: '2px 4px' }}
                />
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ 
      width: isExplorerOpen ? '160px' : '0px', 
      background: '#0a0a0f', 
      borderRight: isExplorerOpen ? '1px solid rgba(255,255,255,0.05)' : 'none', 
      display: 'flex', 
      flexDirection: 'column',
      overflow: 'hidden',
      transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease',
      opacity: isExplorerOpen ? 1 : 0,
      flexShrink: 0
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', width: '160px' }}>
        <span style={{ color: '#fff', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Explorer</span>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span title="New File" style={{ display: 'inline-flex' }}>
            <FilePlus 
              size={14} 
              color="#a1a1aa" 
              cursor="pointer" 
              onClick={() => setCreatingItem({ type: 'file', path: '' })} 
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}
            />
          </span>
          <span title="New Folder" style={{ display: 'inline-flex' }}>
            <FolderPlus 
              size={14} 
              color="#a1a1aa" 
              cursor="pointer"
              onClick={() => setCreatingItem({ type: 'folder', path: '' })}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}
            />
          </span>
        </div>
      </div>
      <div 
        style={{ flex: 1, overflowY: 'auto', paddingTop: '10px', display: 'flex', flexDirection: 'column', width: '160px' }}
      >
        {renderTree(tree)}
      </div>
    </div>
  );
};
