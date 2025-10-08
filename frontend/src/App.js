// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import UserList from "./component/UserList";
// import AddUser from "./component/AddUser";
// import EditUser from "./component/EditUser";


// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<UserList />} />
//         <Route path="/add" element={<AddUser />} />
//         <Route path="/edit/:id" element={<EditUser />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/NavBar";
import Sidebar from "./component/SideBar";
import UserList from "./component/UserList";
import AddUser from "./component/AddUser";
import EditUser from "./component/EditUser";
import Dashboard from "./pages/dashboard";
import Produk from "./pages/product";
import Transaksi from "./pages/transaksi";

function App() {
  return (
    <BrowserRouter>
      <div className="columns is-gapless" style={{ minHeight: "100vh" }}>
        {/* Sidebar */}
        <div className="column is-narrow">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="column">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/produk" element={<UserList />} />
            <Route path="/transaksi" element={<Transaksi />} />
            {/* <Route path="/user" element={<UserList />} /> */}
            <Route path="/add" element={<AddUser />} />
            <Route path="/edit/:id" element={<EditUser />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
