import { useState } from "react";
import "./App.css";
import CreateUser from "./component/CreateUser";
// import Sidebar from "./component/Sidebar";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <CreateUser />
      {/* <Sidebar /> */}
    </>
  );
}

export default App;
