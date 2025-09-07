import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { approveOne, rejectOne, toggleSelect } from "../postsSlice";
import ModalPost from "./ModalPosts";

export default function PostItem({ post }){
  const dispatch = useDispatch();
  const selected = useSelector(s => !!s.posts.selected[post.id]);
  const [open, setOpen] = React.useState(false);

  const disabled = post.status !== "pending";

  return (
    <li className={`border rounded p-3 flex items-start justify-between ${disabled ? "opacity-60" : ""}`}>
      <div className="flex items-start gap-3 w-full">
        <input type="checkbox" checked={selected} onChange={()=>dispatch(toggleSelect(post.id))} disabled={disabled}/>
        <div className="flex-1">
          <button onClick={()=>setOpen(true)} className="text-left text-lg font-medium hover:underline">
            {post.title}
          </button>
          <div className="text-sm text-gray-600">{post.author.username} • {post.reportedReason} • {new Date(post.reportedAt).toLocaleString()}</div>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="px-3 py-1 border rounded" onClick={()=>dispatch(approveOne(post.id))} disabled={disabled}>Approve</button>
        <button className="px-3 py-1 border rounded bg-red-50" onClick={()=>dispatch(rejectOne({id:post.id}))} disabled={disabled}>Reject</button>
      </div>

      {open && <ModalPost initialId={post.id} onClose={()=>setOpen(false)} />}
    </li>
  );
}
