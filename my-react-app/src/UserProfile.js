import React from "react";

function UserProfile({ name, age }) {
  return React.createElement(
    "div",
    null,
    React.createElement("h2", null, "User Name: " + name),
    React.createElement("p", null, "Age: " + age)
  );
}

export default UserProfile;
