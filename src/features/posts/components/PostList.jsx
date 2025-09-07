// src/features/posts/components/PostList.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, toggleSelect, selectAllOnPage, clearSelection, setFilter } from "../postsSlice";
import PostItem from "./PostItem";
import BatchToolbar from "./BatchToolbar";
import FiltersTabs from "./FiltersTabs";
import Pagination from "./Pagination";

export default function PostList(){
  const dispatch = useDispatch();
  const { items, status, selected, filter } = useSelector(s => s.posts);
  const [page, setPage] = useState(1);
  const perPage = 10;

  useEffect(()=>{ dispatch(fetchPosts()); }, [dispatch]);

  const filtered = useMemo(()=> items.filter(p => p.status === filter), [items, filter]);
  const pageItems = filtered.slice((page-1)*perPage, page*perPage);

  const allIdsOnPage = pageItems.map(p => p.id);
  const allSelectedOnPage = allIdsOnPage.every(id => selected[id]);

  const handleSelectAll = () => {
    if(allSelectedOnPage) dispatch(clearSelection());
    else dispatch(selectAllOnPage(allIdsOnPage));
  };

  return (
    <div className="p-4">
      <FiltersTabs filter={filter} onChange={(f)=>dispatch(setFilter(f))} counts={{
        pending: items.filter(i=>i.status==="pending").length,
        approved: items.filter(i=>i.status==="approved").length,
        rejected: items.filter(i=>i.status==="rejected").length
      }}/>
      <BatchToolbar />
      <div className="flex items-center gap-3 my-2">
        <input type="checkbox" className="w-4 h-4" checked={allSelectedOnPage} onChange={handleSelectAll}/>
        <span>{Object.keys(selected).length} selected</span>
      </div>

      {status==="loading" ? <div>Loading...</div> :
        pageItems.length === 0 ? <div className="py-10 text-center text-muted">No posts</div> :
        <ul className="space-y-2">
          {pageItems.map(p => <PostItem key={p.id} post={p} />)}
        </ul>
      }

      <Pagination total={filtered.length} perPage={perPage} page={page} onPage={setPage} />
    </div>
  );
}
