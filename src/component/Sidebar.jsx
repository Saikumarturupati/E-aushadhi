// import React from "react";
// import { NavLink, useLocation } from "react-router-dom";

// import {
//   LayoutDashboard,
//   Pill,
//   Plus,
//   Bell,
//   Users,
//   Settings,
//   LogOut,
//   Activity,
//   MessageCircle,
//   Accessibility,
//   UserPlus,
// } from "lucide-react";

// const Sidebar = ({ user, onLogout, notificationCount }) => {
//   const location = useLocation();
//   const currentPath = location.pathname;

//   const menuItems = [
//     { id: "/auth", label: "Dashboard", icon: LayoutDashboard },
//     { id: "/auth/medicines", label: "Medicine Inventory", icon: Pill },
//     { id: "/auth/create_user", label: "Create User", icon: UserPlus },
//     {
//       id: "/auth/notifications",
//       label: "Notifications",
//       icon: Bell,
//       badge: notificationCount,
//     },
//     {
//       id: "/auth/users",
//       label: "User Management",

//       icon: Users,
//       adminOnly: true,
//     },
//     { id: "/auth/chatbot", label: "AI Assistant", icon: MessageCircle },
//     { id: "/auth/add-medicine", label: "Add Medicine", icon: Plus },
//     { id: "/auth/CreateNewBill", label: "CreateNewBill", icon: Accessibility },
//   ];

//   const filteredMenuItems = menuItems.filter(
//     (item) => !item.adminOnly || user.role === "admin"
//   );

//   return (
//     <div className="w-64 bg-gradient-to-b from-white to-gray-50 shadow-2xl border-r border-gray-200 flex flex-col">
//       <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-indigo-600">
//         <div className="flex items-center space-x-3">
//           <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
//             <Activity className="h-6 w-6 text-white" />
//           </div>
//           <div>
//             <h1 className="text-xl font-bold text-white">E - Aushadhi</h1>
//             <p className="text-sm text-blue-100">Medical Inventory</p>
//           </div>
//         </div>
//       </div>

//       <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
//         <div className="flex items-center space-x-3">
//           <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
//             <span className="text-white font-bold text-sm">
//               {user.name
//                 .split(" ")
//                 .map((n) => n[0])
//                 .join("")}
//             </span>
//           </div>
//           <div className="flex-1">
//             <p className="text-sm font-semibold text-gray-800">{user.name}</p>
//             <p
//               className={`text-xs font-medium capitalize px-2 py-1 rounded-full ${
//                 user.role === "admin"
//                   ? "bg-purple-100 text-purple-700"
//                   : user.role === "pharmacist"
//                   ? "bg-blue-100 text-blue-700"
//                   : "bg-green-100 text-green-700"
//               }`}
//             >
//               {user.role}
//             </p>
//           </div>
//         </div>
//       </div>

//       <nav className="flex-1 p-4">
//         <ul className="space-y-2">
//           {filteredMenuItems.map((item) => {
//             const Icon = item.icon;
//             const isActive = currentPath === item.id;

//             return (
//               <li key={item.id}>
//                 <NavLink
//                   to={item.id}
//                   className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
//                     isActive
//                       ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
//                       : "text-gray-600 hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 hover:text-gray-800"
//                   }`}
//                 >
//                   <Icon className="h-5 w-5" />
//                   <span className="text-sm font-semibold">{item.label}</span>
//                   {item.badge > 0 && (
//                     <span
//                       className={`ml-auto text-xs px-2 py-1 rounded-full font-bold ${
//                         isActive
//                           ? "bg-white/20 text-white"
//                           : "bg-red-500 text-white"
//                       }`}
//                     >
//                       {item.badge}
//                     </span>
//                   )}
//                 </NavLink>
//               </li>
//             );
//           })}
//         </ul>
//       </nav>

//       <div className="p-4 border-t border-gray-200">
//         <button className="w-full flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 hover:text-gray-800 rounded-xl transition-all duration-300 transform hover:scale-105">
//           <Settings className="h-5 w-5" />
//           <span className="text-sm font-semibold">⚙️ Settings</span>
//         </button>
//         <button
//           onClick={onLogout}
//           className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100 rounded-xl transition-all duration-300 transform hover:scale-105 mt-2"
//         >
//           <LogOut className="h-5 w-5" />
//           <span className="text-sm font-semibold">🚪 Logout</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;
