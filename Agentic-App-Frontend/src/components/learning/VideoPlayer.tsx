import React from 'react';
import YouTube from 'react-youtube';
import { CheckCircle2, Play, Film, Clock, ChevronDown, ChevronRight } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

interface VideoPlayerProps {
  activeTask: any;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ activeTask }) => {
  const { activeTaskId, completedVideos } = useLearningStore();
  const [activeVideoIndex, setActiveVideoIndex] = React.useState(0);
  const [expandedTitles, setExpandedTitles] = React.useState<Record<string, boolean>>({});

  // Reset video index when active task changes
  React.useEffect(() => {
    setActiveVideoIndex(0);
  }, [activeTaskId]);

  const normalizedVideos = React.useMemo(() => {
    if (activeTask.videos && activeTask.videos.length > 0) {
      return activeTask.videos;
    }
    if (activeTask.video) {
      let youtubeId = '';
      if (activeTask.video.embed_url) {
         youtubeId = activeTask.video.embed_url.split('embed/')[1].split('?')[0];
      } else if (activeTask.video.url && activeTask.video.url.includes('watch?v=')) {
         youtubeId = activeTask.video.url.split('watch?v=')[1].split('&')[0];
      }
      return [{
        youtubeId,
        title: activeTask.video.title || activeTask.title || 'Video Lesson',
        duration: activeTask.video.duration || activeTask.time || 'Full Video',
      }];
    }
    if (activeTask.videoUrl) {
      let youtubeId = '';
      if (activeTask.videoUrl.includes('embed/')) {
        youtubeId = activeTask.videoUrl.split('embed/')[1].split('?')[0];
      } else if (activeTask.videoUrl.includes('watch?v=')) {
        youtubeId = activeTask.videoUrl.split('watch?v=')[1].split('&')[0];
      }
      return [{
        youtubeId,
        title: activeTask.videoTitle || activeTask.title || 'Video Lesson',
        duration: activeTask.time || 'Full Video',
      }];
    }
    return [];
  }, [activeTask]);

  const currentVideo = normalizedVideos[activeVideoIndex];

  const intervalRef = React.useRef<any>(null);

  const handleStateChange = (event: any) => {
    if (event.data === 1) { // PLAYING
      if (!intervalRef.current && activeTaskId) {
        intervalRef.current = setInterval(() => {
          const currentTime = Math.floor(event.target.getCurrentTime());
          const duration = Math.floor(event.target.getDuration());
          
          if (duration > 0 && currentTime >= 0) {
            const currentEvidence = useLearningStore.getState().evidence[activeTaskId] || {};
            const segments = currentEvidence['video_segments_watched'] || [];
            if (!segments.includes(currentTime)) {
              useLearningStore.getState().recordEvidence(activeTaskId, 'video_segments_watched', [...segments, currentTime]);
            }
            if (!currentEvidence['video_duration']) {
              useLearningStore.getState().recordEvidence(activeTaskId, 'video_duration', duration);
            }
          }
        }, 1000);
      }
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  };

  React.useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0a0d16', overflow: 'hidden' }}>
      
      {/* Video Viewport Container (Stretches vertically right above bottom footer bar) */}
      <div style={{ 
        width: '100%', 
        flex: 1,
        minHeight: '620px', 
        background: '#000000', 
        position: 'relative',
        boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        overflow: 'hidden'
      }}>
         {currentVideo?.youtubeId ? (
            <YouTube
               key={currentVideo.youtubeId}
               videoId={currentVideo.youtubeId}
               onStateChange={handleStateChange}
               opts={{ 
                 width: '100%', 
                 height: '100%', 
                 playerVars: { 
                   autoplay: 1, 
                   vq: 'hd1080', 
                   rel: 0, 
                   modestbranding: 1,
                   start: currentVideo.startTime || 0,
                   end: currentVideo.endTime || undefined
                 } 
               }}
               style={{ width: '100%', height: '100%' }}
               iframeClassName="w-full h-full"
            />
         ) : (
            <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: '0.9rem', gap: '8px' }}>
              <Film size={20} color="#64748b" />
              <span>Video lesson stream unavailable</span>
            </div>
         )}
      </div>

      {/* Playlist & Interactive Navigation Pane */}
      <div style={{ flex: '0 0 auto', display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '12px 20px' }}>
         
         {/* Playlist Header */}
         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <Film size={15} color="#c084fc" />
             <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#f8fafc', letterSpacing: '0.3px', textTransform: 'uppercase' }}>
               Course Video Playlist ({normalizedVideos.length})
             </span>
           </div>

           <span style={{ fontSize: '0.72rem', color: '#94a3b8', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '10px', fontWeight: 700 }}>
             Lesson {activeVideoIndex + 1} of {normalizedVideos.length || 1}
           </span>
         </div>

         {/* Playlist Items List */}
         <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px', paddingRight: '4px' }}>
            {normalizedVideos.map((vid: any, idx: number) => {
              const isActive = activeVideoIndex === idx;
              const isCompleted = completedVideos[vid.youtubeId];
              
              return (
                 <div 
                  key={idx} 
                  onClick={() => setActiveVideoIndex(idx)} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    padding: '10px 14px', 
                    borderRadius: '10px', 
                    cursor: 'pointer', 
                    background: isActive ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.16) 0%, rgba(59, 130, 246, 0.16) 100%)' : 'rgba(255,255,255,0.02)', 
                    border: isActive ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid rgba(255,255,255,0.04)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)';
                    }
                  }}
                 >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                       <div style={{ 
                         width: '24px', 
                         height: '24px', 
                         borderRadius: '6px', 
                         background: isActive ? '#a855f7' : 'rgba(255,255,255,0.06)', 
                         display: 'flex', 
                         alignItems: 'center', 
                         justifyContent: 'center',
                         flexShrink: 0
                       }}>
                         {isActive ? (
                           <Play size={12} fill="#ffffff" color="#ffffff" />
                         ) : (
                           <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 }}>{idx + 1}</span>
                         )}
                       </div>
                       
                       <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                         <span style={{ 
                           color: isActive ? '#ffffff' : '#e2e8f0', 
                           fontSize: '0.82rem', 
                           fontWeight: isActive ? 800 : 500,
                           whiteSpace: expandedTitles[idx] ? 'normal' : 'nowrap',
                           overflow: expandedTitles[idx] ? 'visible' : 'hidden',
                           textOverflow: expandedTitles[idx] ? 'clip' : 'ellipsis',
                           transition: 'all 0.2s ease'
                         }}>
                           {vid.title ? vid.title.replace(/^[0-9️⃣🔟1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣\s\.\-—:_⭐]+/gu, '').trim() : `Video Lesson ${idx + 1}`}
                         </span>
                         
                         {/* Toggle Arrow */}
                         <div 
                           onClick={(e) => {
                             e.stopPropagation(); // prevent playing video when expanding
                             setExpandedTitles(prev => ({ ...prev, [idx]: !prev[idx] }));
                           }}
                           style={{ 
                             cursor: 'pointer', 
                             padding: '2px', 
                             borderRadius: '4px',
                             background: 'rgba(255,255,255,0.05)',
                             display: 'flex',
                             alignItems: 'center',
                             justifyContent: 'center',
                             flexShrink: 0
                           }}
                         >
                           {expandedTitles[idx] ? (
                             <ChevronDown size={14} color="#a1a1aa" />
                           ) : (
                             <ChevronRight size={14} color="#a1a1aa" />
                           )}
                         </div>
                       </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                       <span style={{ color: '#94a3b8', fontSize: '0.72rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                         <Clock size={11} /> {vid.duration || 'Full Course'}
                       </span>
                       {isCompleted ? (
                         <CheckCircle2 size={15} color="#34d399" />
                       ) : (
                         <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.2)' }}></div>
                       )}
                    </div>
                 </div>
              );
            })}
          </div>
       </div>
    </div>
  );
};
