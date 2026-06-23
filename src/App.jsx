import "./App.css";
import UserTable from "./components/UserTable";
import UserCards from "./components/UserCards";

function App() {
  return (
    <>
      <h1>Custom Hook Demo</h1>

      <UserTable />

      <hr />

      <UserCards />
    </>
  );
}

export default App;