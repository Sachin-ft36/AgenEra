import { useLearningStore } from '../../../store/useLearningStore';
import { PythonWorkspace } from './PythonWorkspace';
import { LinuxWorkspace } from './LinuxWorkspace';
import { SQLWorkspace } from './SQLWorkspace';
import { AIWorkspace } from './AIWorkspace';
import { CoreWorkspace } from './CoreWorkspace';

export const WorkspaceSwitcher = () => {
  const { activeMissionId, dayData } = useLearningStore();

  // 1. Try to determine workspace from active mission in dayData
  const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
  
  let targetSubject = '';

  if (activeMission) {
    const icon = (activeMission.icon || '').toLowerCase();
    const id = (activeMission.id || '').toLowerCase();
    const title = (activeMission.title || '').toLowerCase();

    if (id === 'project_mission' || icon === 'project') {
      return <CoreWorkspace />;
    } else if (id.includes('orientation')) {
      targetSubject = 'python';
    } else if (icon === 'database' || icon === 'sql' || id.includes('sql') || title.includes('sql')) {
      targetSubject = 'sql';
    } else if (icon === 'git' || icon === 'linux' || id.includes('linux') || id.includes('git') || title.includes('linux') || title.includes('git')) {
      targetSubject = 'linux';
    } else if (icon === 'ai' || id.includes('ai') || title.includes('ai prompt') || title.includes('mega prompt')) {
      targetSubject = 'ai';
    } else if (icon === 'dsa' || id.includes('dsa') || title.includes('dsa')) {
      targetSubject = 'dsa';
    } else if (icon === 'python' || id.includes('python') || title.includes('python')) {
      targetSubject = 'python';
    }
  }

  // 2. Fallback to search params if active mission didn't match
  if (!targetSubject) {
    const urlParams = new URLSearchParams(window.location.search);
    targetSubject = urlParams.get('subject') || 'python';
  }

  // 3. Route to the specialized workspace component
  switch (targetSubject) {
    case 'python':
    case 'dsa':
      return <PythonWorkspace />;
    case 'linux':
    case 'git':
      return <LinuxWorkspace />;
    case 'sql':
      return <SQLWorkspace />;
    case 'ai':
      return <AIWorkspace />;
    default:
      return <CoreWorkspace />;
  }
};

