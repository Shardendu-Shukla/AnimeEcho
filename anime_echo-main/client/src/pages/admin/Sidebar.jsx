import { ChartNoAxesColumn, SquareLibrary } from "lucide-react";
import React from "react";
import { Link, Outlet } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="flex bg-black min-h-screen text-white">
      {/* Sidebar panel */}
      <div className="hidden lg:block w-[250px] sm:w-[300px] p-5 sticky top-0 h-screen
                      border-r border-gray-700 bg-gray-900">
        <div className="space-y-8 mt-20">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 text-white hover:text-yellow-500"
          >
            <ChartNoAxesColumn size={22} className="text-white" />
            <h1 className="font-medium">Dashboard</h1>
          </Link>
          <Link
            to="/admin/course"
            className="flex items-center gap-2 text-white hover:text-yellow-500"
          >
            <SquareLibrary size={22} className="text-white" />
            <h1 className="font-medium">Anime</h1>
          </Link>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 p-10 bg-black">
        <Outlet />
      </div>
    </div>
  );
};

export default Sidebar;
