// // App.js
// import React from "react";
// import UserProfile from "./UserProfile.js";
// import withLogger from "./withLogger.js";
// import useToggle from "./useToggle";

// // Wrap UserProfile with the HOC
// const UserProfileWithLogger = withLogger(UserProfile);

// function App() {
//   // Use the custom hook
//   const [isOn, toggleIsOn] = useToggle(false);

//   return (
//     <div>
      
//       {/* HOC component */}
//       <UserProfileWithLogger name="Viraj" age={17} />

//       {/* Custom hook usage */}
//       <h2>The switch is {isOn ? "ON" : "OFF"}</h2>
//       <button onClick={toggleIsOn}>Toggle</button>
//     </div>
//   );
// }

// export default App;






function StudentList() {
  const students = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Amit" },
    { id: 3, name: "Priya" }
  ];

  return (
    <ul>
      {students.map((student) => (
        <li key={student.id}>
          {student.name}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;
