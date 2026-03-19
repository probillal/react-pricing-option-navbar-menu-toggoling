import React from "react";

const Link = ({ route }) => {
  return (
    <div>
      <ul>
        {/* <li>{route.path}</li> */}
        <a href={route.path}>{route.name}</a>
      </ul>
    </div>
  );
};

export default Link;
