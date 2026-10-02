import { useEffect, useRef , useState} from "react";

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

  const [mute, setMute] = useState(true);

  function handleSound() {
    setMute(current => !current);
  }
  return (
    <div ref={reelRef} className="reel">
      <video
        ref={videoRef}
        className="reel-video"
        src={reel.video}
        loop
        playsInline
        muted={mute}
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

        <button onClick={handleSound} type="button" className="sound-btn">
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M19 5a10 10 0 0 1 0 14" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default Reel;
