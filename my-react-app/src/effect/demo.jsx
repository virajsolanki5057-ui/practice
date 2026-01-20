// Empty Dependency


// ---------------------------------------------
// import React, { useEffect } from "react";

// function EmptyDependency() {
//   useEffect(() => {
//     console.log("useEffect - Runs ONLY ONCE (mount)");
//   }, []);

//   return (
//     <div>
//         <h2>Empty Dependency </h2>
//         <p>This effect funs only once.</p>
//     </div>
//   )
// }

// export default EmptyDependency;


 //-------------------------------------------------



//  Single Dependency




// import React, { useState, useEffect } from "react";

// function SingleDependency() {
//     const [ count, setCount ] = useState(0);

//     useEffect(() => {
//         console.log("useEffcet - Run when COUNT changes");
//     }, [count]);
//     return(

//     <div>
//         <h2>Single Dependency</h2>
//         <p>Count: {count}</p>

//         <button onClick={() => setCount(count + 1)}>
//             Increase Count
//             </button> 
//     </div>
//     )
// }

// export default SingleDependency;

// ---------------------------------------



// Multiple Dependencies 


// import React, { useState, useEffect } from "react";

// function MultipleDependencies() {
//     const [ count, setCount ] = useState(0);
//     const [name, setName] = useState("");
//     const [age, setAge] = useState(18);

//     useEffect(() => {
//         console.log("🟡 useEffect — Run when ANY dependency changes")
//         console.log("Current:", { count, name, age});
//     }, [count, name, age]);
//     return (
//         <div>
//             <h2> Multiple Dependency</h2>

//             <p>Count: {count}</p>
//             <button onClick={() => setCount(count + 1)}>Increase Count</button>

//             <br /><br />


//             <p>Name: {name}</p>
//             <input
//             type="text"
//             placeholder="Enter name"
//             onChange={(e) => setName(e.target.value)}
//             />

//             <br  /><br />

//             <p>Age: {age}</p>
//             <button onClick={() => setAge(age + 1)}>Increase Age</button>
//         </div>
//     )
// }

// export default MultipleDependencies;



// ----------------------------------------------------------------------------


// Props Drilling



// import React from "react";

// function App() {
//   const user = "Viraj";

//   return <Parent user={user} />;
// }

// function Parent({ user }) {
//   return <Child user={user} />;
// }

// function Child({ user }) {
//     return <SubChild user = {user} />;
// }

// function SubChild({ user }) {
//     return <h1>Hello {user}</h1>;
// }
// export default App;





import React, { createContext, useContext } from "react";

// 1️⃣ Create Context
const UserContext = createContext();

function App() {
  const user = "Viraj";

  return (
    // 2️⃣ Provide Context (give data)
    <UserContext.Provider value={user}>
      <Parent />
    </UserContext.Provider>
  );
}

function Parent() {
  return <Child />;
}

function Child() {
  return <SubChild />;
}

function SubChild() {
  // 3️⃣ Use Context (get data directly)
  const user = useContext(UserContext);

  return <h1>Hi My Name Is {user}</h1>;
}
export default App;




