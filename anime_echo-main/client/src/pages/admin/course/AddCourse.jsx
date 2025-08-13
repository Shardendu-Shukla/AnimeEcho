import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateCourseMutation } from "@/features/api/courseApi";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const AddCourse = () => {
  const navigate = useNavigate();

  const [createCourse, { data, isLoading, error, isSuccess }] =
    useCreateCourseMutation();

  const [courseTitle, setCourseTitle] = useState("");
  const [category, setCategory] = useState("");

  const getSelectedCategory = (value) => {
    setCategory(value);
  };

  const createCourseHandler = async () => {
    await createCourse({ courseTitle, category });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Radhey Radhey");
      navigate("/admin/course");
    }
  }, [isSuccess, error, data, navigate]);

  return (
    <div className="flex-1 mx-10 bg-black min-h-screen text-white py-10">
      <div className="mb-4">
        <h1 className="font-bold text-xl">
          Let's add some adventure into your life !!!
        </h1>
        <p className="text-sm text-gray-400"> Life is the question and the answer, unfolding with every breath we take.</p>
      </div>

      <div className="space-y-6">
        <div>
          <Label className="text-white">Title</Label>
          <Input
            type="text"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            placeholder="Naam Jaap"
            className="bg-gray-900 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
          />
        </div>

        <div>
          <Label className="text-white">Category</Label>
          <Select onValueChange={getSelectedCategory}>
            <SelectTrigger className="w-[180px] bg-gray-900 text-white border-gray-700 focus:ring-yellow-500">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 text-white border-gray-700">
              <SelectGroup>
                <SelectLabel className="text-white">Category</SelectLabel>
                <SelectItem value="Radhey Radhey">Shounen</SelectItem>
                <SelectItem value="Jai Shree Krishna">Seinen</SelectItem>
                <SelectItem value="Ram Ram">Shoujo</SelectItem>
                <SelectItem value="Jai Siya Ram">Psychological</SelectItem>
                <SelectItem value="RadhaKrishna">Isekai</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => navigate("/admin/course")}
            className="border-gray-700 text-white hover:bg-gray-800"
          >
            Back
          </Button>
          <Button
            disabled={isLoading}
            onClick={createCourseHandler}
            className="bg-yellow-600 hover:bg-yellow-700 text-black disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Welcome
              </>
            ) : (
              "Create"
            )}
          </Button>
        </div>

        <div>
          <Label className="text-white">Title</Label>
          <Input
            type="text"
            name="courseTitle"
            placeholder="Naam Jaap"
            className="bg-gray-900 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
          />
        </div>
      </div>
    </div>
  );
};

export default AddCourse;
