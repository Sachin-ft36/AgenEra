import React from 'react';
import YouTube from 'react-youtube';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

interface VideoPlayerProps {
  activeTask: any;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ activeTask }) => {
  const { completedVideos } = useLearningStore();
  const [activeVideoIndex, setActiveVideoIndex] = React.useState(0);

  // We are keeping VideoPlayer minimal and self-contained. 
  // Future enhancements can move this to global store if other components need to control the active video.

  const handleNextTopic = () => {
    // Logic to navigate to next topic would go here.
    // For now, it just resets index since we don't have the full handleNextTopic logic in the component.
    setActiveVideoIndex(0);
  }

  const handlePrevTopic = () => {
    setActiveVideoIndex(0);
  }

  return (
    <>
      <div style={{ width: '100%', aspectRatio: '16/9', background: '#000', position: 'relative' }}>
         {activeTask.videos?.[activeVideoIndex]?.youtubeId ? (
            <YouTube
               key={activeTask.videos[activeVideoIndex].youtubeId}
               videoId={activeTask.videos[activeVideoIndex].youtubeId}
               opts={{ 
                 width: '100%', height: '100%', 
                 playerVars: { 
                   autoplay: 1, vq: 'hd1080', rel: 0, modestbranding: 1,
                   start: activeTask.videos[activeVideoIndex].startTime || 0,
                   end: activeTask.videos[activeVideoIndex].endTime || undefined
                 } 
               }}
               style={{ width: '100%', height: '100%' }}
            />
         ) : (
            <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#71717a' }}>Video Unavailable</div>
         )}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '20px' }}>
         <span style={{ fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '15px' }}>Playlist ({activeTask.videos?.length || 0} Videos)</span>
         <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {activeTask.videos?.map((vid: any, idx: number) => (
               <div key={idx} onClick={() => setActiveVideoIndex(idx)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 15px', borderRadius: '8px', cursor: 'pointer', background: activeVideoIndex === idx ? 'rgba(168, 85, 247, 0.15)' : 'transparent', border: activeVideoIndex === idx ? '1px solid rgba(168, 85, 247, 0.3)' : '1px solid transparent' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                     <span style={{ color: activeVideoIndex === idx ? '#d8b4fe' : '#a1a1aa', fontSize: '0.85rem', fontWeight: 600 }}>{idx + 1}.</span>
                     <span style={{ color: activeVideoIndex === idx ? '#fff' : '#e4e4e7', fontSize: '0.85rem', fontWeight: activeVideoIndex === idx ? 600 : 500 }}>{vid.title}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                     <span style={{ color: '#a1a1aa', fontSize: '0.8rem' }}>{vid.duration || 'TBD'}</span>
                     {completedVideos[vid.youtubeId] ? <CheckCircle size={14} color="#a855f7" /> : <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '1.5px solid #3f3f46' }}></div>}
                  </div>
               </div>
            ))}
          </div>
          
          {/* Video Bottom Navigation */}
          <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button onClick={() => { if (activeVideoIndex > 0) setActiveVideoIndex(activeVideoIndex - 1); else handlePrevTopic(); }} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#e4e4e7', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, padding: '10px 20px', borderRadius: '8px', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}>
              <ChevronLeft size={16} /> {activeVideoIndex > 0 ? 'Previous Video' : 'Previous Topic'}
            </button>
            
            <button onClick={() => { if (activeTask.videos && activeVideoIndex < activeTask.videos.length - 1) setActiveVideoIndex(activeVideoIndex + 1); else { handleNextTopic(); setActiveVideoIndex(0); } }} style={{ background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.2)', color: '#d8b4fe', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, padding: '10px 20px', borderRadius: '8px', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(168, 85, 247, 0.2)' }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(168, 85, 247, 0.1)' }}>
              {activeTask.videos && activeVideoIndex < activeTask.videos.length - 1 ? 'Next Video' : 'Next Topic'} <ChevronRight size={16} />
            </button>
          </div>
       </div>
    </>
  );
};
