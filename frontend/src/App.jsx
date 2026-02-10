


// import { Routes, Route } from "react-router-dom";
// 
// import Login from "./pages/Login";
// import SignUp from "./pages/Signup";
// import UserDashboard from "./pages/UserDashboard";
// import DriverDashboard from "./pages/DriverDashBoard";
// import AdminDashboard from "./pages/AdminDashboard";
// import ProtectedRoute from "./components/RouteTimeline";
// import About from "./pages/About";
// import BusSearch from "./components/BusSearch";

// import CreatePostForm from "./components/CreatePostForm";


// function App() {
//   return (
//     <>
     
//       <Routes>
//         <Route path="/Login" element={<Login />} />
//         <Route path="/Signup" element={<SignUp />} />
//         <Route path="/about" element={<About />} />
// <Route path="/search" element={<BusSearch />} />
// <Route path="/create-post" element={<CreatePostForm />} />
// <Route path="/account" element={<UserDashboard />} />


//         <Route path="/UserDashboard" element={
//           <ProtectedRoute>
//             <UserDashboard />
//           </ProtectedRoute>
//         } />

//         <Route path="/DriverDashboard" element={
//           <ProtectedRoute role="driver">
//             <DriverDashboard />
//           </ProtectedRoute>
//         } />

//         <Route path="/AdminDashboard" element={
//           <ProtectedRoute role="admin">
//             <AdminDashboard />
//           </ProtectedRoute>
//         } />
//       </Routes>
//     </>
//   );
// }

// export default App;


// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import SignUp from "./pages/Signup";
// import EditBus from "./pages/EditBus";
// import BusDetail from "./components/BusDetail";
// import Footer from "./components/Footer";

// import UserDashboard from "./pages/UserDashboard";
// import DriverDashboard from "./pages/DriverDashboard";
// import AdminDashboard from "./pages/AdminDashboard";
// import ProtectedRoute from "./components/ProtectedRoute";
// import About from "./pages/About";
// import BusSearch from "./components/BusSearch";
// import CreatePostForm from "./components/CreatePostForm";
// import AccountRedirect from "./pages/AccountRedirect";
// import Services from "./pages/Services";

// function App() {
//   return (
//     <>
      

//       <Routes>

//         <Navbar />
//         {/* Public */}
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<SignUp />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/search" element={<BusSearch />} />
//         <Route path="/bus/:id" element={<BusDetail />} />
        

//         {/* Driver only */}
//         <Route
//           path="/create-post"
//           element={
//             <ProtectedRoute role="driver">
//               <CreatePostForm />
//             </ProtectedRoute>
//           }
//         />

//         {/* Account Redirect */}
//         <Route
//           path="/account"
//           element={
//             <ProtectedRoute>
//               <AccountRedirect />
//             </ProtectedRoute>
//           }
//         />

//         {/* Dashboards */}
//         <Route
//           path="/userdashboard"
//           element={
//             <ProtectedRoute>
//               <UserDashboard />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/driver-dashboard"
//           element={
//             <ProtectedRoute role="driver">
//               <DriverDashboard />
//             </ProtectedRoute>
//           }
//         />
// {!window.location.pathname.startsWith("/AdminDashboard") && <Navbar />}

//         <Route
//           path="/AdminDashboard"
//           element={
//             <ProtectedRoute role="admin">
//               <AdminDashboard />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//   path="/driver/edit-bus/:id"
//   element={
//     <ProtectedRoute role="driver">
//       <EditBus />
//     </ProtectedRoute>
//   }
// />
    
//       </Routes>
//       <Footer />
//     </>
//   );
// }

// export default App;



//For admin
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/Signup";
import EditBus from "./pages/EditBus";
import BusDetail from "./components/BusDetail";
import Footer from "./components/Footer";

import UserDashboard from "./pages/UserDashboard";
import DriverDashboard from "./pages/DriverDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import About from "./pages/About";
import BusSearch from "./components/BusSearch";
import CreatePostForm from "./components/CreatePostForm";
import AccountRedirect from "./pages/AccountRedirect";
import Services from "./pages/Services";

function App() {
  const location = useLocation();

  // Hide Navbar for admin dashboard only
  const hideNavbar = location.pathname.startsWith("/AdminDashboard");

  return (
    <>
      {!hideNavbar && <Navbar />} {/* Navbar only if not admin */}

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/services" element={<Services />} />
        <Route path="/search" element={<BusSearch />} />
        <Route path="/bus/:id" element={<BusDetail />} />

        {/* Driver only */}
        <Route
          path="/create-post"
          element={
            <ProtectedRoute role="driver">
              <CreatePostForm />
            </ProtectedRoute>
          }
        />

        {/* Account redirect */}
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <AccountRedirect />
            </ProtectedRoute>
          }
        />

        {/* Dashboards */}
        <Route
          path="/userdashboard"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/driver-dashboard"
          element={
            <ProtectedRoute role="driver">
              <DriverDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/AdminDashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/driver/edit-bus/:id"
          element={
            <ProtectedRoute role="driver">
              <EditBus />
            </ProtectedRoute>
          }
        />
      </Routes>

      {!hideNavbar && <Footer />} {/* Footer also hidden for admin */}
    </>
  );
}

export default App;
