import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./compo/Home";
import About from "./compo/About";
import SayUser from "./compo/User";
import App from "./App";
import Contact from "./compo/Contact";
import Post from "./compo/Post";
import PostPage from "./compo/PostPage";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="account">
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route path="/user/:userId" element={<SayUser />} />
        <Route path="posts" element={<Post />} />
        <Route path="posts/:postId" element={<PostPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
