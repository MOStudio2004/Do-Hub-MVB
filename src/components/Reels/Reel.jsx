import { useEffect, useRef} from "react";

function Reel({ reel }) {
  const videoRef = useRef(null);
  const reelRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play();
        } else {
          videoRef.current?.pause();
        }
      },
      {
        threshold: 0.7,
      },
    );

    if (reelRef.current) {
      observer.observe(reelRef.current);
    }

    return () => observer.disconnect();
  }, []);

 

  return (
    <div ref={reelRef} className="reel">
      <video
        ref={videoRef}
        className="reel-video"
        src={reel.video}
        loop
        playsInline
        
      />
      <div className="reel-controls">
        <img className="reel-avatar" src={reel.avatar} alt="avatar" />
        <button type="button" className="reel-like-btn">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3Zm0 0 5-8a3 3 0 0 1 2 3l-1 5h6a3 3 0 0 1 3 3l-1 6a3 3 0 0 1-3 2H7" />
          </svg>
        </button>
        <button type="button" className="reel-comment-btn">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
          </svg>
        </button>

        <button
          type="button"
          className="reel-menu-btn"
          aria-label="Post options"
        >
          ⋮
        </button>


      </div>
      <div className="reel-info">
       <h3 className="reel-owner">{reel.username}</h3>
       <p className="caption-reel">{reel.captions}</p>
      </div>
    </div>
  );
}

export default Reel;
