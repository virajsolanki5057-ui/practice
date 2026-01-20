import React, { useEffect, useState } from "react";

function withLogger(WrappedComponent) {
  return function (props) {
    const [renderCount, setRenderCount] = useState(0);

    useEffect(() => {
      setRenderCount(prev => prev +0);
      console.log("Rendered", renderCount + 2);
    });

    return React.createElement(
      "div",
      {
        style: {
          border: "1px solid pink",
          padding: "10px",
          margin: "10px"
        }
      },
      React.createElement(WrappedComponent, props),
      React.createElement("p", null, "Render Count: " + renderCount)
    );
  };
}

export default withLogger;
