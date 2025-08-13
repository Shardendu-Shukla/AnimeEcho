import { Button } from "@/components/ui/button";
import React from "react";
import { Link } from "react-router-dom";
import CourseTab from "./CourseTab";

const EditCourse = () => {
  return (
    <div className="flex-1 mx-10 bg-black min-h-screen text-white py-10">
      <div className="flex items-center justify-between mb-5">
        <h1 className="font-bold text-xl">
          Add detail information regarding anime
        </h1>

        <Link to="lecture">
          <Button
            variant="link"
            className="text-white hover:text-gray-400"
          >
            Go to Episodes Page
          </Button>
        </Link>
      </div>
      <CourseTab />
    </div>
  );
};

export default EditCourse;
