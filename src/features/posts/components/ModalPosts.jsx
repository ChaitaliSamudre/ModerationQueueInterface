import React from "react";
import { useSelector } from "react-redux";

export default function ModalPost({ initialId, onClose }){
  const posts = useSelector(s => s.posts.items);
  const [idx, setIdx] = React.useState(posts.findIndex(p=>p.id===initialId));
  const post = posts[idx];

  React.useEffect(()=>{
    const onKey = (e) => {
      if(e.key === "Escape") onClose();
      if(e.key === "ArrowRight" && idx < posts.length-1) setIdx(i=>i+1);
      if(e.key === "ArrowLeft" && idx > 0) setIdx(i=>i-1);
    };
    window.addEventListener("keydown", onKey);
    return ()=> window.removeEventListener("keydown", onKey);
  }, [idx, posts.length, onClose]);

  if(!post) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}/>
      <div className="bg-white rounded shadow-lg max-w-3xl w-full p-6 z-10">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold">{post.title}</h2>
            <div className="text-sm text-gray-600">{post.author.username} • {post.reportedReason}</div>
          </div>
          <div className="flex gap-2">
            <button onClick={()=>setIdx(i=>Math.max(0,i-1))} disabled={idx===0}>Prev</button>
            <button onClick={()=>setIdx(i=>Math.min(posts.length-1,i+1))} disabled={idx===posts.length-1}>Next</button>
            <button onClick={onClose} aria-label="Close modal">Close</button>
          </div>
        </div>
        <hr className="my-4" />
        <div className="prose max-h-96 overflow-auto">
          <p>{post.content}</p>
        </div>
      </div>
    </div>
  );
}
