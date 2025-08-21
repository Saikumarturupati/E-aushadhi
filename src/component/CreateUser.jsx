// import React from "react";
// import {
//   LayoutDashboard,
//   ClipboardList,
//   Users,
//   FileSpreadsheet,
//   Settings,
//   LogOut,
//   UserCheck,
// } from "lucide-react";

// const CreateUser = () => {
//   return (

//     <div className="min-h-full w-full bg-gray-100 flex">
//       <aside className="w-64 bg-white shadow-lg flex flex-col">
//         <div className="p-6 border-b">
//           <h2 className="text-xl font-bold text-blue-600">E-Aushadhi</h2>
//           <p className="text-sm text-gray-500">Medical Inventory</p>
//         </div>

//         <nav className="flex-1 p-4">
//           <ul className="space-y-3">
//             <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <LayoutDashboard className="w-5 h-5 text-blue-600" />
//               <span>Dashboard</span>
//             </li>
//             <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <UserCheck className="w-5 h-5 text-blue-600" />
//               <span>CreateUser</span>
//             </li>
//             <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <ClipboardList className="w-5 h-5 text-blue-600" />
//               <span>Medicine Inventory</span>
//             </li>
//             <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <Users className="w-5 h-5 text-blue-600" />
//               <span>User Management</span>
//             </li>
//             <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <FileSpreadsheet className="w-5 h-5 text-blue-600" />
//               <span>Bills / Reports</span>
//             </li>
//             <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <Settings className="w-5 h-5 text-blue-600" />
//               <span>Settings</span>
//             </li>
//           </ul>
//         </nav>

//         <div className="p-4 border-t">
//           <button className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-red-100 text-red-600">
//             <LogOut className="w-5 h-5" />
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}

//       <main className=" bg-b-700 flex-1 p-6">
//         {/* Topbar */}
//         <header className="flex justify-between items-center bg-white p-4 shadow rounded-lg mb-6">
//           <div className="flex items-center gap-3">
//             <img src="/user.svg" alt="user" className="w-10 h-12" />
//             <div>
//               <h1 className="font-semibold text-black-200">Create User</h1>
//               <small className="text-sm text-gray-500">
//                 Medicine-Inventory
//               </small>
//             </div>
//           </div>
//         </header>

//         {/* Content */}
//         <div className=" width-[3px] grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Form Section */}
//           <section className="bg-white p-6 rounded-xl shadow">
//             <h2 className="text-xl font-bold text-gray-700 mb-2">
//               Create User
//             </h2>
//             <p className="text-sm text-gray-500 mb-6">
//               Add a new user to the Human - Wildlife Conflict Management
//               Platform.
//             </p>

//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 className="p-2 border rounded-lg"
//               />
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 className="p-2 border rounded-lg"
//               />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 required
//                 className="p-2 border rounded-lg"
//               />
//               <input
//                 type="password"
//                 placeholder="Confirm Password"
//                 required
//                 className="p-2 border rounded-lg"
//               />
//               <input
//                 type="text"
//                 placeholder="User Name"
//                 className="p-2 border rounded-lg"
//               />
//               <input
//                 type="text"
//                 placeholder="Store ID"
//                 className="p-2 border rounded-lg"
//               />

//               <select className="p-2 border rounded-lg">
//                 <option>Store Type</option>
//                 <option value="CS">CS</option>
//                 <option value="RH">RH</option>
//                 <option value="SDN">SDN</option>
//                 <option value="Women-Hospital">Women-Hospital</option>
//               </select>

//               <input
//                 type="text"
//                 placeholder="Address"
//                 className="p-2 border rounded-lg"
//               />

//               <input
//                 type="tel"
//                 placeholder="Enter 10-digit Mobile Number"
//                 maxLength="10"
//                 required
//                 className="p-2 border rounded-lg"
//               />
//               <input
//                 type="text"
//                 placeholder="Pincode"
//                 maxLength="6"
//                 required
//                 className="p-2 border rounded-lg"
//               />

//               <select className="p-2 border rounded-lg">
//                 <option>Select Role</option>
//                 <option value="super_admin">Pharmacist</option>
//                 <option value="admin">User</option>
//                 <option value="forest_officer">Admin</option>
//                 <option value="ranger">Staff</option>
//               </select>

//               <select className="p-2 border rounded-lg">
//                 <option>Select District</option>
//                 <option value="hyderabad">Hyderabad</option>
//                 <option value="rangareddy">Ranga Reddy</option>
//                 <option value="medchal">Medchal</option>
//                 <option value="nalgonda">Nalgonda</option>
//                 <option value="warangal">Warangal</option>
//                 <option value="khammam">Khammam</option>
//                 <option value="karimnagar">Karimnagar</option>
//               </select>

//               <select className="p-2 border rounded-lg">
//                 <option>Select State</option>
//                 <option value="andhra_pradesh">Andhra Pradesh</option>
//                 <option value="telangana">Telangana</option>
//                 <option value="karnataka">Karnataka</option>
//                 <option value="tamil_nadu">Tamil Nadu</option>
//                 <option value="kerala">Kerala</option>
//                 <option value="maharashtra">Maharashtra</option>
//               </select>

//               <select className="p-2 border rounded-lg">
//                 <option>Status</option>
//                 <option value="Active">Active</option>
//                 <option value="InActive">Inactive</option>
//               </select>
//             </form>

//             {/* Buttons */}
//             <div className="flex justify-end gap-4 mt-6">
//               <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
//                 Cancel
//               </button>
//               <button className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 text-black">
//                 CreateUser
//               </button>
//             </div>
//           </section>

//           {/* Upload Section */}
//           <section className="bg-white p-6 rounded-xl shadow">
//             <h2 className="text-xl font-bold text-gray-700 mb-4">Upload</h2>
//             <button className="px-4 py-2 mb-4 bg-green-600 text-black rounded-lg hover:bg-green-700">
//               Sample Excel
//             </button>

//             <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg text-center">
//               <div className="flex justify-center mb-2">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="w-8 h-8 text-gray-500"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path d="M12 3v12" />
//                   <path d="m17 8-5-5-5 5" />
//                   <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
//                 </svg>
//               </div>
//               <p className="text-gray-500 text-sm">
//                 Drag and drop your file here <br /> or
//               </p>
//               <button className="mt-3 px-4 py-2 bg-blue-600 text-black rounded-lg hover:bg-blue-700">
//                 Select File
//               </button>
//               <div className="mt-2">
//                 <small className="text-gray-400">Supported formats: XLSX</small>
//               </div>
//             </div>

//             <div className="mt-4 border rounded-lg p-3 text-center">
//               <img
//                 src="/image1.jpeg"
//                 alt="No Preview"
//                 className="mx-auto rounded-lg"
//               />
//               {/* <p className="text-gray-400">🌲 NO PREVIEW</p> */}
//             </div>
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default CreateUser;








































































































// import React, { useState } from "react";
// import {
//   LayoutDashboard,
//   ClipboardList,
//   Users,
//   FileSpreadsheet,
//   Settings,
//   LogOut,
//   UserCheck,
//   Menu,
//   X,
// } from "lucide-react";

// const CreateUser = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="min-h-screen w-full bg-gray-100 flex mg-0 p-0 border">
//       {/* Sidebar */}
//       <aside
//         className={`fixed top-0 left-0 h-full w-60 bg-white shadow-lg flex flex-col transform transition-transform duration-300 z-50 
//         ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
//       >
//         <div className="p-4 border-b flex justify-between items-center">
//           <div>
//             <h2 className="text-xl font-bold text-blue-600">E-Aushadhi</h2>
//             <p className="text-sm text-gray-500">Medical Inventory</p>
//           </div>
//           {/* Close button only for mobile */}
//           <button
//             onClick={() => setSidebarOpen(false)}
//             className="md:hidden text-gray-700"
//           >
//             <X className="w-6 h-6" />
//           </button>
//         </div>

//         <nav className="flex-1 p-4">
//           <ul className="space-y-3">
//             <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <LayoutDashboard className="w-5 h-5 text-blue-600" />
//               <span className="text-base">Dashboard</span>
//             </li>
//             <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <UserCheck className="w-5 h-5 text-blue-600" />
//               <span className="text-base">CreateUser</span>
//             </li>
//             <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <ClipboardList className="w-5 h-5 text-blue-600" />
//               <span className="text-base">Medicine Inventory</span>
//             </li>
//             <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <Users className="w-5 h-5 text-blue-600" />
//               <span className="text-base">User Management</span>
//             </li>
//             <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <FileSpreadsheet className="w-5 h-5 text-blue-600" />
//               <span className="text-base">Bills / Reports</span>
//             </li>
//             <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-100 cursor-pointer">
//               <Settings className="w-5 h-5 text-blue-600" />
//               <span className="text-base">Settings</span>
//             </li>
//           </ul>
//         </nav>

//         <div className="p-4 border-t">
//           <button className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-red-100 text-red-600 text-base">
//             <LogOut className="w-5 h-5" />
//             Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 w-full md:ml-60">
//         {/* Topbar */}
//         <header className="flex justify-between items-center bg-white p-4 shadow rounded-lg mb-4">
//           <div className="flex items-center gap-3">
//             {/* Hamburger menu (only mobile) */}
//             <button
//               onClick={() => setSidebarOpen(true)}
//               className="md:hidden text-gray-700"
//             >
//               <Menu className="w-7 h-7" />
//             </button>
//             <img src="/user.svg" alt="user" className="w-10 h-12" />
//             <div>
//               <h1 className="font-semibold text-gray-800 text-lg">Create User</h1>
//               <small className="text-sm text-gray-500">Medicine-Inventory</small>
//             </div>
//           </div>
//         </header>

//         {/* Content */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
//           {/* Form Section */}
//           <section className="bg-white p-6 rounded-xl shadow w-full">
//             <h2 className="text-xl font-bold text-gray-700 mb-2">Create User</h2>
//             <p className="text-sm text-gray-500 mb-4">
//               Add a new user to the Medical Inventory Platform.
//             </p>

//             <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <input type="text" placeholder="Full Name" className="p-2 border rounded-lg w-full" />
//               <input type="email" placeholder="Email Address" className="p-2 border rounded-lg w-full" />
//               <input type="password" placeholder="Password" className="p-2 border rounded-lg w-full" />
//               <input type="password" placeholder="Confirm Password" className="p-2 border rounded-lg w-full" />
//               <input type="text" placeholder="User Name" className="p-2 border rounded-lg w-full" />
//               <input type="text" placeholder="Store ID" className="p-2 border rounded-lg w-full" />
//               <select className="p-2 border rounded-lg w-full">
//                 <option>Store Type</option>
//                 <option value="CS">CS</option>
//                 <option value="RH">RH</option>
//                 <option value="SDN">SDN</option>
//               </select>
//               <input type="text" placeholder="Address" className="p-2 border rounded-lg w-full" />
//               <input type="tel" placeholder="Mobile Number" maxLength="10" className="p-2 border rounded-lg w-full" />
//               <input type="text" placeholder="Pincode" maxLength="6" className="p-2 border rounded-lg w-full" />
//               <select className="p-2 border rounded-lg w-full">
//                 <option>Select Role</option>
//                 <option value="pharmacist">Pharmacist</option>
//                 <option value="user">User</option>
//                 <option value="admin">Admin</option>
//               </select>
//               <select className="p-2 border rounded-lg w-full">
//                 <option>Select State</option>
//                 <option value="telangana">Telangana</option>
//                 <option value="andhra_pradesh">Andhra Pradesh</option>
//               </select>
//               <select className="p-2 border rounded-lg w-full">
//                 <option>Status</option>
//                 <option value="Active">Active</option>
//                 <option value="InActive">Inactive</option>
//               </select>
//             </form>

//             {/* Buttons */}
//             <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
//               <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 w-full sm:w-auto">
//                 Cancel
//               </button>
//               <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 w-full sm:w-auto">
//                 Create User
//               </button>
//             </div>
//           </section>

//           {/* Upload Section */}
//           <section className="bg-white p-6 rounded-xl shadow w-full">
//             <h2 className="text-lg font-bold text-gray-700 mb-4">Upload</h2>
//             <button className="px-4 py-2 mb-4 bg-green-600 text-white rounded-lg hover:bg-green-700">
//               Sample Excel
//             </button>

//             <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg text-center">
//               <p className="text-gray-500 text-sm">
//                 Drag and drop your file here <br /> or
//               </p>
//               <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
//                 Select File
//               </button>
//               <div className="mt-2">
//                 <small className="text-gray-400">Supported formats: XLSX</small>
//               </div>
//             </div>
//             <div className="mt-4 border rounded-lg p-3 text-center">
//               <img
//                 src="/image1.jpeg"
//                 alt="No Preview"
//                 className="mx-auto rounded-lg max-h-40 object-contain"
//               />
//             </div>
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default CreateUser;













































import React, { useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  FileSpreadsheet,
  Settings,
  LogOut,
  UserCheck,
  Menu,
  X,
} from "lucide-react";

const CreateUser = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-gray-100 flex overflow-x-hidden ">
      {/* Sidebar */}
      <aside
        className= {`fixed top-0 left-0 h-full w-80 bg-white shadow-lg flex flex-col transform transition-transform duration-500 z-50
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full "} md:translate-x-0`}
      >
        <div className="p-4 border-b flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-blue-600">E-Aushadhi</h2>
            <p className="text-sm text-gray-500">Medical Inventory</p>
          </div>
          {/* Close (mobile only) */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-gray-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-3">
            {[
              { icon: LayoutDashboard, label: "Dashboard" },
              { icon: UserCheck, label: "Create User" },
              { icon: ClipboardList, label: "Medicine Inventory" },
              { icon: Users, label: "User Management" },
              { icon: FileSpreadsheet, label: "Bills / Reports" },
              { icon: Settings, label: "Settings" },
            ].map(({ icon: Icon, label }, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-100 cursor-pointer"
              >
                <Icon className="w-5 h-5 text-blue-600" />
                <span className="text-base">{label}</span>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t-blue">
          <button className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-red-100 text-red-600 text-base">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-2 md:p-3 w-full md:ml-80">
        {/* Topbar */}
        <header className="flex justify-between items-center bg-white p-4 shadow rounded-lg mb-4">
          <div className="flex items-center gap-3">
            {/* Hamburger (mobile only) */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-gray-700"
            >
              <Menu className="w-7 h-7" />
            </button>
            <img src="/user.svg" alt="user" className="w-10 h-12"/>
            <div>
              <h3 className="font-semibold text-gray-800 text-lg">Create User</h3>
              <small className="text-sm text-gray-500">Medicine-Inventory</small>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {/* Form Section */}
          <section className="bg-white p-6 rounded-xl shadow w-full">
            <h2 className="text-xl font-bold text-gray-700 mb-2">Create User</h2>
            <p className="text-sm text-gray-500 mb-4">
              Add a new user to the Medical Inventory Platform.
            </p>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" className="p-2 border rounded-lg w-full cursor-pointer" />
              <input type="email" placeholder="Email Address" className="p-2 border rounded-lg w-full cursor-pointer" />
              <input type="password" placeholder="Password" className="p-2 border rounded-lg w-full cursor-pointer" />
              <input type="password" placeholder="Confirm Password" className="p-2 border rounded-lg w-full cursor-pointer" />
              <input type="text" placeholder="User Name" className="p-2 border rounded-lg w-full cursor-pointer" />
              <input type="text" placeholder="Store ID" className="p-2 border rounded-lg w-full cursor-pointer" />
              <select className="p-2 border rounded-lg w-full cursor-pointer">
                <option>Store Type</option>
                <option value="CS">CS</option>  
                <option value="RH">RH</option>
                <option value="SDN">SDN</option>
              </select>
              <input type="text" placeholder="Address" className="p-2 border rounded-lg w-full cursor-pointer" />
              <input type="tel" placeholder="Mobile Number" maxLength="10" className="p-2 border rounded-lg w-full cursor-pointer" />
              <input type="text" placeholder="Pincode" maxLength="6" className="p-2 border rounded-lg w-full cursor-pointer" />
              <select className="p-2 border rounded-lg w-full cursor-pointer">
                <option>Select Role</option>
                <option value="pharmacist">Pharmacist</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              <select className="p-2 border rounded-lg w-full cursor-pointer">
                <option>Select State</option>
                <option value="telangana">Telangana</option>
                <option value="andhra_pradesh">Andhra Pradesh</option>
              </select>
              <select className="p-2 border rounded-lg w-full cursor-pointer">
                <option>Status</option>
                <option value="Active">Active</option>
                <option value="InActive">Inactive</option>
              </select>
            </form>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
              <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 w-full sm:w-auto">
                Cancel
              </button>
              <button className="px-4 py-2 bg-blue-600 text-black rounded-lg hover:bg-blue-700 w-full sm:w-auto">
                Create User
              </button>
            </div>
          </section>

          {/* Upload Section */}
          <section className="bg-white p-6 rounded-xl shadow w-full">
            <h2 className="text-lg font-bold text-gray-700 mb-4">Upload</h2>
            <button className="px-4 py-2 mb-4 bg-green-600 text-black rounded-lg hover:bg-green-700 w-full sm:w-auto">
              Sample Excel
            </button>

            <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg text-center">
              <p className="text-gray-500 text-sm">
                Drag and drop your file here <br /> or
              </p>
              <button className="mt-3 px-4 py-2 bg-blue-600 text-black rounded-lg hover:bg-blue-700 w-full sm:w-auto">
                Select File
              </button>
              <div className="mt-2">
                <small className="text-gray-400">Supported formats: XLSX</small>
              </div>
            </div>

            <div className="mt-4 border rounded-lg p-3 text-center">
              <img
                src="/image1.jpeg"
                alt="No Preview"
                className="mx-auto rounded-lg max-h-40 object-contain"
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default CreateUser;


