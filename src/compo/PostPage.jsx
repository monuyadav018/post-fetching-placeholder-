import React, { useState, useEffect } from "react";
import { Card, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";

const PostPage = () => {
  const params = useParams();
  const [data, setData] = useState([]);
  useEffect((post) => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`)
      .then((data) => data.json())
      .then((data) => setData(data));
  }, []);
  if (data === null) return <p>Loading</p>;
  return (
    <div>
      <h1>Post Data</h1>
      <Card style={{ width: "18rem", margin: "auto" }}>
        <Card.Body>
          <Card.Title>{data.title}</Card.Title>
          <Card.Text>{data.body}</Card.Text>
          <Button variant="primary" href="/posts">
            All posts
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
};
export default PostPage;
