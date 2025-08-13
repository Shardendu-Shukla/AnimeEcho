import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetCreatorCourseQuery } from "@/features/api/courseApi";
import { Edit2 } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const CourseTable = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetCreatorCourseQuery();

  if (isLoading) {
    return (
      <h1 className="text-white text-center mt-10">
        Please wait bhai ...!!!
      </h1>
    );
  }

  return (
    <div className="flex-1 mx-10 bg-black min-h-screen text-white py-10">
      <div className="mb-4">
        <h1 className="font-bold text-xl">Your Anime Courses</h1>
        <p className="text-sm text-gray-400">
          Guiding others towards the light ✨
        </p>
      </div>

      <Button
        onClick={() => navigate(`create`)}
        className="mb-6 bg-yellow-600 hover:bg-yellow-700 text-black"
      >
        Take a step towards salvation!!!
      </Button>

      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <Table className="w-full bg-gray-900 text-white">
          <TableCaption className="text-gray-400">
            A list of your recent courses.
          </TableCaption>
          <TableHeader>
            <TableRow className="border-b border-gray-700">
              <TableHead className="w-[100px] text-white">Price</TableHead>
              <TableHead className="text-white">Status</TableHead>
              <TableHead className="text-white">Title</TableHead>
              <TableHead className="text-right text-white">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data?.courses?.map((course) => (
              <TableRow
                key={course._id}
                className="border-b border-gray-700 hover:bg-gray-800"
              >
                <TableCell className="font-medium">
                  {course.coursePrice || "NA"}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-yellow-500 text-yellow-500">
                    {course.isPublished ? "Published" : "Draft"}
                  </Badge>
                </TableCell>
                <TableCell>{course.courseTitle}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => navigate(`${course._id}`)}
                    className="text-white hover:bg-gray-700"
                  >
                    <Edit2 />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CourseTable;
