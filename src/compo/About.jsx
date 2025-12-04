import React from "react";
import { Card, Button } from "react-bootstrap";
import Home from "./Home";

const About = () => {
  return (
    <div className="card">
      <Home />
      <h1 style={{ margin: "auto", marginBottom: "40px" }}>About me</h1>
      <Card style={{ width: "18rem", margin: "auto" }}>
        <Card.Img
          variant="top"
          src="https://m.media-amazon.com/images/M/MV5BODk3OWIyY2MtM2E0MS00OWYyLTlkNDktMzY4MTE1MDhiYzBiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
        />
        <Card.Body>
          <Card.Title>Monu Yadav </Card.Title>
          <Card.Text>
            I am software developer from the batch 2021-25. Recently joined
            TechGiant company Netflix. I prefer to work from home.
          </Card.Text>
          <Button variant="primary" href="/home">
            Go Home page
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
};
export default About;
