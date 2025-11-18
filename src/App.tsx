import { Routes, Route } from "react-router-dom";
import ServerList from "./ServerList";
import NewServer from "./NewServer";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ServerList />} />
      <Route path="/newserver" element={<NewServer />} />
    </Routes>
  );
}
