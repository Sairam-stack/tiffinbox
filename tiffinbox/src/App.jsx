import React, { Suspense } from "react";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="app-root">
      <Suspense fallback={<div className="loading">Loading...</div>}>
        <Home />
      </Suspense>
    </div>
  );
}
