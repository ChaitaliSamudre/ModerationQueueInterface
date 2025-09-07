// src/App.jsx
import React from "react";
import { Provider } from "react-redux";
import { store } from "./app/store";
import PostList from "./features/posts/components/PostList";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Moderation Queue</h1>
          <div className="text-sm text-gray-500">
            Shortcuts: <kbd className="px-1">A</kbd> Approve · <kbd className="px-1">R</kbd> Reject · <kbd className="px-1">Space</kbd> Preview
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto py-6">
          <PostList />
        </main>

        {/* Toast for Undo, confirmations, etc. */}
        <Toaster position="bottom-right" />
      </div>
    </Provider>
  );
}
