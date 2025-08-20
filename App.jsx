import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import BasketDetails from "./pages/BasketDetails";

function App() {
  return (
  <Router>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/basket/:basketId" element={<BasketDetails />}/>
    </Routes>
    </Router>
  );
}

export default App;
