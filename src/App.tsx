import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import Research from "./pages/Research";
import Publications from "./pages/Publications";
import Lab from "./pages/Lab";
import Join from "./pages/Join";
import Memories from "./pages/Memories";
import BlogPosts from "./pages/BlogPosts";
import Keratinocyte from "./pages/Keratinocyte";
import Organelles from "./pages/Organelles";
import SkinBarrier from "./pages/SkinBarrier";
import BlogPostSkin from "./pages/BlogPostSkin";
import BlogPostGender from "./pages/BlogPostGender";
import BlogPostWomenScience from "./pages/BlogPostWomenScience";
import BlogPostBridge from "./pages/BlogPostBridge";
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
function App() {
return (
  <BrowserRouter>

    <ScrollToTop />

    <Navbar />

    <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/research"
          element={<Research />}
        />
        <Route
          path="/publications"
          element={<Publications />}
        />
        <Route
          path="/lab"
          element={<Lab />}
        />
     <Route path="/memories"
      element={<Memories />}
       />
       <Route
  path="/blog-post"
  element={<BlogPosts />}
/>
<Route
  path="/blog-post/the-skin-a-battleground"
  element={<BlogPostSkin />}
/>
<Route
  path="/blog-post/do-cells-have-a-gender-lets-imagine"
  element={<BlogPostGender />}
/><Route
  path="/blog-post/why-should-young-women-consider-a-career-in-science"
  element={<BlogPostWomenScience />}
/>
<Route
  path="/blog-post/to-bridge-the-gap-between-basic-and-medical-science"
  element={<BlogPostBridge />}
/>
        <Route
          path="/join"
          element={<Join />}
        />
        <Route
          path="/research/keratinocyte"
          element={<Keratinocyte />}
        />
        <Route
          path="/research/organelles"
          element={<Organelles />}
        />
        <Route
  path="/research/skin-barrier"
  element={<SkinBarrier />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;