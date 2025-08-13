import RichTextEditor from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Toaster } from "@/components/ui/sonner";
import {
  useEditCourseMutation,
  useGetCourseByIdQuery,
  usePublishCourseMutation,
} from "@/features/api/courseApi";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const CourseTab = () => {
  const [input, setInput] = useState({
    courseTitle: "",
    subTitle: "",
    description: "",
    category: "",
    courseLevel: "",
    coursePrice: "",
    courseThumbnail: "",
  });

  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.courseId;

  const {
    data: coursebyIdData,
    isLoading: courseByIdLoading,
    refetch,
  } = useGetCourseByIdQuery(courseId, { refetchOnMountOrArgChange: true });

  const [publishCourse] = usePublishCourseMutation();
  const course = coursebyIdData?.course;

  useEffect(() => {
    if (course) {
      setInput({
        courseTitle: course.courseTitle,
        subTitle: course.subTitle,
        description: course.description,
        category: course.category,
        courseLevel: course.courseLevel,
        coursePrice: course.coursePrice,
        courseThumbnail: "",
      });
    }
  }, [course]);

  const [editCourse, { data, isLoading, isSuccess, error }] =
    useEditCourseMutation();

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const selectCategory = (value) => setInput({ ...input, category: value });
  const selectCourseLevel = (value) =>
    setInput({ ...input, courseLevel: value });

  const selectThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) setInput({ ...input, courseThumbnail: file });
  };

  const updateCourseHandler = async () => {
    const formData = new FormData();
    formData.append("courseTitle", input.courseTitle);
    formData.append("subTitle", input.subTitle);
    formData.append("description", input.description);
    formData.append("category", input.category);
    formData.append("courseLevel", input.courseLevel);
    formData.append("coursePrice", input.coursePrice);
    formData.append("courseThumbnail", input.courseThumbnail);
    await editCourse({ formdata: formData, courseId });
  };

  const publishStatusHandler = async (action) => {
    try {
      const response = await publishCourse({ courseId, query: action });
      if (response.data) {
        refetch();
        toast.success(response.data.message);
      }
    } catch {
      toast.error("Failed to publish or unpublish course");
    }
  };

  useEffect(() => {
    if (isSuccess) toast.success(data.message || "Course update");
    if (error) toast.error(error.data.message || "Failed to update course");
  }, [isSuccess, error]);

  if (courseByIdLoading)
    return <Loader2 className="h-4 w-4 animate-spin text-white" />;

  return (
    <div className="bg-black text-white min-h-screen p-6">
      <Toaster />
      <Card className="bg-gray-900 border-gray-700">
        <CardHeader className="flex justify-between">
          <div>
            <CardTitle className="text-white">Basic Anime Information</CardTitle>
            <CardDescription className="text-gray-400">
              Make changes to your anime here, Click save when you are done.
            </CardDescription>
          </div>
          <div className="space-x-2">
            <Button
              disabled={coursebyIdData?.course.lectures.length === 0}
              variant="outline"
              onClick={() =>
                publishStatusHandler(
                  coursebyIdData?.course.isPublished ? "false" : "true"
                )
              }
              className="border-gray-700 text-white hover:bg-gray-800"
            >
              {coursebyIdData?.course.isPublished ? "Unpublish" : "Publish"}
            </Button>
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-black">
              Remove Anime
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 mt-5">
            <div>
              <Label className="text-white">Anime Title</Label>
              <Input
                type="text"
                name="courseTitle"
                value={input.courseTitle}
                onChange={changeEventHandler}
                placeholder="Radhey Radhey"
                className="bg-gray-800 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
              />
            </div>
            <div>
              <Label className="text-white">Sub Title</Label>
              <Input
                type="text"
                name="subTitle"
                value={input.subTitle}
                onChange={changeEventHandler}
                placeholder="yoyo!!!"
                className="bg-gray-800 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
              />
            </div>

            <div>
              <Label className="text-white">Description</Label>
              <div className="bg-gray-800 p-2 border border-gray-700">
                <RichTextEditor input={input} setInput={setInput} />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div>
                <Label className="text-white">Category</Label>
                <Select onValueChange={selectCategory}>
                  <SelectTrigger className="w-[180px] bg-gray-800 text-white border-gray-700 focus:ring-yellow-500">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 text-white border-gray-700">
                    <SelectGroup>
                      <SelectLabel className="text-white">
                        Category
                      </SelectLabel>
                      <SelectItem value="Radhey Radhey">Shounen</SelectItem>
                                      <SelectItem value="Jai Shree Krishna">Seinen</SelectItem>
                                      <SelectItem value="Ram Ram">Shoujo</SelectItem>
                                      <SelectItem value="Jai Siya Ram">Psychological</SelectItem>
                                      <SelectItem value="RadhaKrishna">Isekai</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-white">Craze Level</Label>
                <Select onValueChange={selectCourseLevel}>
                  <SelectTrigger className="w-[180px] bg-gray-800 text-white border-gray-700 focus:ring-yellow-500">
                    <SelectValue placeholder="Select a course level" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 text-white border-gray-700">
                    <SelectGroup>
                      <SelectLabel className="text-white">
                        Course Level
                      </SelectLabel>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Advance">Advance</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-white">Price in (INR)</Label>
                <Input
                  type="number"
                  name="coursePrice"
                  value={input.coursePrice}
                  onChange={changeEventHandler}
                  placeholder="Free"
                  className="bg-gray-800 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500 w-fit"
                />
              </div>
            </div>
            <div>
              <Label className="text-white">Anime Thumbnail</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={selectThumbnail}
                className="bg-gray-800 border-gray-700 w-fit"
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => navigate("/admin/course")}
                variant="outline"
                className="border-gray-700 text-white hover:bg-gray-800"
              >
                Cancel
              </Button>
              <Button
                disabled={isLoading}
                onClick={updateCourseHandler}
                className="bg-yellow-600 hover:bg-yellow-700 text-black disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Save"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CourseTab;