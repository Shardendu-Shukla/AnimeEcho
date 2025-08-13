import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  useCompleteCourseMutation,
  useGetCourseProgressQuery,
  useInCompleteCourseMutation,
  useUpdateLectureProgressMutation,
} from "@/features/api/courseProgressApi";
import { CheckCircle, CheckCircle2, CirclePlay } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

const CourseProgress = () => {
  const { courseId } = useParams();
  const { data, isLoading, isError, refetch } = useGetCourseProgressQuery(courseId);
  const [updateLectureProgress] = useUpdateLectureProgressMutation();
  const [completeCourse, { data: completeData, isSuccess: completeSuccess }] =
    useCompleteCourseMutation();
  const [inCompleteCourse, { data: inCompleteData, isSuccess: inCompleteSuccess }] =
    useInCompleteCourseMutation();

  useEffect(() => {
    if (completeSuccess) {
      refetch();
      toast.success(completeData.message);
    }
    if (inCompleteSuccess) {
      refetch();
      toast.success(inCompleteData.message);
    }
  }, [completeSuccess, inCompleteSuccess]);

  const [currentLecture, setCurrentLecture] = useState(null);

  if (isLoading)
    return <h1 className="text-white text-center mt-10">Loading...</h1>;
  if (isError)
    return <h1 className="text-red-500 text-center mt-10">Failed to load</h1>;

  const { courseDetails, progress, completed } = data.data;
  const { courseTitle, lectures } = courseDetails;
  const initialLecture = currentLecture || lectures[0];

  const isLectureCompleted = (id) =>
    progress.some((p) => p.lectureId === id && p.viewed);

  const handleLectureProgress = async (id) => {
    await updateLectureProgress({ courseId, lectureId: id });
    refetch();
  };

  const handleSelectLecture = (lec) => {
    setCurrentLecture(lec);
    handleLectureProgress(lec._id);
  };

  const handleCompleteCourse = () => completeCourse(courseId);
  const handleInCompleteCourse = () => inCompleteCourse(courseId);

  return (
    <div className="flex-1 mx-10 bg-black min-h-screen text-white py-10 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{courseTitle}</h1>
        <Button
          onClick={completed ? handleInCompleteCourse : handleCompleteCourse}
          variant={completed ? "outline" : "default"}
          className={completed ? "border-gray-700 text-white hover:bg-gray-800" : ""}
        >
          {completed ? (
            <div className="flex items-center">
              <CheckCircle className="h-4 w-4 mr-2" /> Completed
            </div>
          ) : (
            "Mark as completed"
          )}
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Video Section */}
        <div className="flex-1 md:w-3/5 bg-gray-900 rounded-lg shadow-lg p-4">
          <video
            src={currentLecture?.videoUrl || initialLecture.videoUrl}
            controls
            className="w-full h-auto rounded-md"
            onPlay={() =>
              handleLectureProgress(currentLecture?._id || initialLecture._id)
            }
          />
          <h3 className="mt-2 text-lg font-medium">
            Episode{" "}
            {lectures.findIndex(
              (l) => l._id === (currentLecture?._id || initialLecture._id)
            ) + 1}
            : {currentLecture?.lectureTitle || initialLecture.lectureTitle}
          </h3>
        </div>

        {/* Lecture Sidebar */}
        <div className="md:w-2/5 bg-gray-900 rounded-lg border border-gray-700 p-4">
          <h2 className="font-semibold text-xl mb-4">Episodes</h2>
          <div className="space-y-3 max-h-[60vh] overflow-y-auto">
            {lectures.map((lec) => (
              <Card
                key={lec._id}
                onClick={() => handleSelectLecture(lec)}
                className={`cursor-pointer transition transform ${
                  lec._id === currentLecture?._id ? "bg-gray-800" : ""
                }`}
              >
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center">
                    {isLectureCompleted(lec._id) ? (
                      <CheckCircle2 className="text-green-500 mr-2" />
                    ) : (
                      <CirclePlay className="text-gray-500 mr-2" />
                    )}
                    <span className="text-white font-medium">
                      {lec.lectureTitle}
                    </span>
                  </div>
                  {isLectureCompleted(lec._id) && (
                    <Badge variant="outline" className="border-green-500 text-green-500">
                      Completed
                    </Badge>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseProgress;