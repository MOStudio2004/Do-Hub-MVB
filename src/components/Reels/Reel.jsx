import { useEffect, useRef } from "react";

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
}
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
muted
/>

</div>
);
}

export default Reel;