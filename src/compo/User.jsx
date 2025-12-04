import React from "react";
import { useParams } from "react-router-dom";

const SayUser = () => {
  const params = useParams();

  return <h1>hello my name is:{params.userId}</h1>;
};
export default SayUser;

{
  /* //  we'll be using the dynamic routes  */
}
