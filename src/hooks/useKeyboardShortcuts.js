import { useEffect } from "react";

export default function useKeyboardShortcuts(handlerMap = {}) {
  useEffect(()=>{
    const onKey = (e) => {
      const active = document.activeElement;
      if(active && ["INPUT","TEXTAREA"].includes(active.tagName)) return;
      const k = e.key.toLowerCase();
      if(k === 'a' && handlerMap.approve) handlerMap.approve(e);
      if(k === 'r' && handlerMap.reject) handlerMap.reject(e);
      if(k === ' ' && handlerMap.space) { e.preventDefault(); handlerMap.space(e); }
      if(k === 'escape' && handlerMap.escape) handlerMap.escape(e);
    };
    window.addEventListener("keydown", onKey);
    return ()=> window.removeEventListener("keydown", onKey);
  }, [handlerMap]);
}
