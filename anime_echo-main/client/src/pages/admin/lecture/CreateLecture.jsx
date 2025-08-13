import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useCreateLectureMutation,
  useGetCourseLectureQuery,
} from "@/features/api/courseApi";
import { Lectern, Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import Lecture from "./Lecture";

const CreateLecture = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const params = useParams();
  const courseId = params.courseId;
  const navigate = useNavigate();

  const [createLecture, { data, isLoading, isSuccess, error }] =
    useCreateLectureMutation();

  const {
    data: lectureData,
    isLoading: lectureLoading,
    isError: lectureError,
    refetch,
  } = useGetCourseLectureQuery(courseId);

  const createLectureHandler = async () => {
    await createLecture({ lectureTitle, courseId });
  };

  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success(data.message);
    }
    if (error) {
      toast.error(error.data.message);
    }
  }, [isSuccess, error]);

  return (
    <div className="flex-1 mx-10 bg-black min-h-screen text-white py-10">
      <div className="mb-4">
        <h1 className="font-bold text-xl">
          Let’s add some adventure into your life !!!
        </h1>
        <p className="text-sm text-gray-400">Enjoy your Life !!!</p>
      </div>

      <div className="space-y-6">
        <div>
          <Label className="text-white">Title</Label>
          <Input
            type="text"
            value={lectureTitle}
            onChange={(e) => setLectureTitle(e.target.value)}
            placeholder="Naam Jaap"
            className="bg-gray-900 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => navigate(`/admin/course/${courseId}`)}
            className="border-gray-700 text-white hover:bg-gray-800"
          >
            Back to Course
          </Button>
          <Button
            disabled={isLoading}
            onClick={createLectureHandler}
            className="bg-yellow-600 hover:bg-yellow-700 text-black disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adventure in the air !!!
              </>
            ) : (
              "Create Lecture"
            )}
          </Button>
        </div>

        <div className="mt-10 space-y-2">
          {lectureLoading ? (
            <p className="text-gray-400">Loading episodes...</p>
          ) : lectureError ? (
            <p className="text-gray-400">Failed to load episodes.</p>
          ) : lectureData.lectures.length === 0 ? (
            <p className="text-gray-400">No episodes available.</p>
          ) : (
            lectureData.lectures.map((lecture, index) => (
              <Lecture
                key={lecture._id}
                lecture={lecture}
                courseId={courseId}
                index={index}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateLecture;
