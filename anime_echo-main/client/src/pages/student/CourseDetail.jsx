import BuyCourseButton from "@/components/BuyCourseButton";
import { Button } from "@/components/ui/button";
import { MessageCircle, HelpCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useGetCourseDetailWithStatusQuery } from "@/features/api/purchaseApi";
import { BadgeInfo, Lock, PlayCircle } from "lucide-react";
import React from "react";
import ReactPlayer from "react-player";
import { useNavigate, useParams } from "react-router-dom";

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } =
    useGetCourseDetailWithStatusQuery(courseId);

  if (isLoading) {
    return <h1 className="text-white text-center mt-10">Loading...</h1>;
  }
  if (isError) {
    return (
      <h1 className="text-red-500 text-center mt-10">
        Failed to load episode details
      </h1>
    );
  }

  const { course, purchased } = data;
  const lastUpdated = course.createdAt.split("T")[0];

  const handleContinueCourse = () => {
    if (purchased) {
      navigate(`/course-progress/${courseId}`);
    }
  };

  return (
    <div className="flex-1 mx-10 bg-black min-h-screen text-white py-10 space-y-8">
      {/* Header */}
      <div className="bg-gray-900 rounded-lg">
        <div className="max-w-7xl mx-auto py-8 px-4 md:px-8 space-y-2">
          <h1 className="font-bold text-3xl">{course.courseTitle}</h1>
          <p className="text-lg text-gray-300">{course.subTitle}</p>
          <p className="text-gray-400">
            Created by{" "}
            <span className="text-yellow-500 underline italic">
              {course.creator.name}
            </span>
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <BadgeInfo size={16} />
            <p>Last updated {lastUpdated}</p>
          </div>
          <p className="text-gray-400">
            Purchases : {course.enrolledStudents.length}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
        {/* Left Column */}
        <div className="w-full lg:w-1/2 space-y-6">
          <h2 className="font-bold text-2xl">Description</h2>
          <p
            className="text-gray-300 text-sm"
            dangerouslySetInnerHTML={{ __html: course.description }}
          />

          <Card className="bg-gray-900 border border-gray-700">
            <CardHeader className="border-b border-gray-700">
              <CardTitle className="text-white">Episode Content</CardTitle>
              <CardDescription className="text-gray-400">
                {course.lectures.length} lectures
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {course.lectures.map((lec, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-gray-300 text-sm"
                >
                  {lec.isPreviewFree ? (
                    <PlayCircle size={14} className="text-yellow-500" />
                  ) : (
                    <Lock size={14} className="text-gray-600" />
                  )}
                  <p>{lec.lectureTitle}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="w-full lg:w-1/3 space-y-6">
          <Card className="bg-gray-900 border border-gray-700">
            <CardContent className="p-4 space-y-4">
              <div className="w-full aspect-video bg-black">
                <ReactPlayer
                  width="100%"
                  height="100%"
                  url={course.lectures[0].videoUrl}
                  controls
                />
              </div>
              <h3 className="text-white font-semibold">
                {course.lectures[0].lectureTitle}
              </h3>
              <Separator className="border-gray-700" />
              <h3 className="text-lg text-yellow-500 font-bold">
                ₹{course.coursePrice}
              </h3>
            </CardContent>
            <CardFooter className="flex justify-center p-4">
              {purchased ? (
                <Button
                  onClick={handleContinueCourse}
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-black"
                >
                  Continue Watching
                </Button>
              ) : (
                <BuyCourseButton courseId={courseId} />
              )}
            </CardFooter>
          </Card>
          <a
       href="https://your.chat.link/here"
       target="_blank"
       rel="noopener noreferrer"
       className="fixed bottom-6 right-6 bg-yellow-600 hover:bg-yellow-700 text-black p-3 rounded-full shadow-lg"
    >
       <MessageCircle size={24} />
     </a>

     <div className="relative flex-1 …">
    
      <a
        href="http://127.0.0.1:7860/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-16 right-6 bg-yellow-600 hover:bg-yellow-700 text-black p-3 rounded-full shadow-lg z-50"
      >
        <HelpCircle size={24} />
      </a>

      <a
        href="http://localhost:5000/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-yellow-600 hover:bg-yellow-700 text-black p-3 rounded-full shadow-lg z-50"
      >
        <MessageCircle size={24} />
      </a>
    </div>
    
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
