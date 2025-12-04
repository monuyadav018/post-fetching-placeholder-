import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Post = () => {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((data) => data.json())
      .then((data) => setPosts(data));
  }, []);
  //   console.log(posts);

  return (
    <div>
      <h1>Title fetched from placeholder</h1>
      {posts.map((post) => (
        <NavLink to={`/posts/${post.id}`}>{post.title}</NavLink>
      ))}
    </div>
  );
};

export default Post;
