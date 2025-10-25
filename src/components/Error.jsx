import React from "react";
import { Link } from "react-router-dom";
import "../styles/error.css";

function Error() {
  return (
    <div className="error-page">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Looks like you took a wrong turn</p>
      <Link to="/">Go Back Home</Link>
    </div>
  );
}

export default Error;