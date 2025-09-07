import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { samplePosts } from "../../api/mockPosts";

// mimic fetch
export const fetchPosts = createAsyncThunk("posts/fetch", async () => {
  await new Promise(r => setTimeout(r, 400));
  return samplePosts;
});

const loadFromStorage = () => {
  try { return JSON.parse(localStorage.getItem("moderation_state") || "{}"); } catch(e){ return {}; }
};

const persisted = loadFromStorage();

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    items: [],
    status: "idle",
    error: null,
    selected: {}, // { postId: true }
    filter: "pending",
    ...persisted
  },
  reducers: {
    approveOne(state, action) {
      const id = action.payload;
      const p = state.items.find(x=>x.id===id);
      if(p && p.status === "pending") p.status="approved";
      delete state.selected[id];
      state.lastAction = { type: "approve", ids: [id], ts: Date.now() };
    },
    rejectOne(state, action) {
      const { id, reason } = action.payload;
      const p = state.items.find(x=>x.id===id);
      if(p && p.status === "pending") {
        p.status="rejected";
        p.rejectionNote = reason || null;
      }
      delete state.selected[id];
      state.lastAction = { type: "reject", ids: [id], ts: Date.now() };
    },
    toggleSelect(state, action) {
      const id = action.payload;
      if(state.selected[id]) delete state.selected[id];
      else state.selected[id] = true;
    },
    selectAllOnPage(state, action) {
      const ids = action.payload; // array
      ids.forEach(id => state.selected[id] = true);
    },
    clearSelection(state) { state.selected = {}; },
    batchApprove(state, action) {
      const ids = action.payload;
      ids.forEach(id => {
        const p = state.items.find(x=>x.id===id);
        if(p && p.status==="pending") p.status="approved";
        delete state.selected[id];
      });
      state.lastAction = { type:"batch_approve", ids, ts: Date.now() };
    },
    batchReject(state, action) {
      const { ids, reason } = action.payload;
      ids.forEach(id=>{
        const p = state.items.find(x=>x.id===id);
        if(p && p.status==="pending") p.status="rejected", p.rejectionNote = reason || null;
        delete state.selected[id];
      });
      state.lastAction = { type:"batch_reject", ids, ts: Date.now() };
    },
    setFilter(state, action) { state.filter = action.payload; },
    undoLast(state) {
      const la = state.lastAction;
      if(!la) return;
      la.ids.forEach(id=>{
        const p = state.items.find(x=>x.id===id);
        if(!p) return;
        if(la.type.includes("approve")) p.status = "pending";
        if(la.type.includes("reject")) { p.status = "pending"; delete p.rejectionNote; }
      });
      state.lastAction = null;
    },
    persistSnapshot(state) {
      try {
        const snapshot = {
          items: state.items.map(x => ({ id: x.id, status: x.status, rejectionNote: x.rejectionNote })),
          filter: state.filter
        };
        localStorage.setItem("moderation_state", JSON.stringify(snapshot));
      } catch(e){ console.warn(e); }
    }
  },
  extraReducers(builder){
    builder
      .addCase(fetchPosts.pending, (s)=>{ s.status="loading"; })
      .addCase(fetchPosts.fulfilled, (s, a)=>{ s.status="succeeded"; s.items = a.payload; })
      .addCase(fetchPosts.rejected, (s, a)=>{ s.status="failed"; s.error = a.error.message; });
  }
});

export const {
  approveOne, rejectOne, toggleSelect, selectAllOnPage, clearSelection,
  batchApprove, batchReject, setFilter, undoLast, persistSnapshot
} = postsSlice.actions;
export default postsSlice.reducer;
