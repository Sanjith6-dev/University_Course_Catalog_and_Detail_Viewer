import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import CourseList from "./components/CourseList";
import CourseDetail from "./components/CourseDetail";
import NotFound from "./components/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<h2>Welcome to the University Portal</h2>} />

        <Route path="/catalog" element={<CourseList />} />

        {/* Dynamic Route */}
        <Route path="/course/:courseId" element={<CourseDetail />} />

        {/* Catch All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
