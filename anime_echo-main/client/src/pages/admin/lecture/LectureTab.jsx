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
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  useEditLectureMutation,
  useGetLectureByIdQuery,
  useRemoveLectureMutation,
} from "@/features/api/courseApi";
import axios from "axios";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

const MEDIA_API = "http://localhost:8080/api/v1/media";

const LectureTab = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const [uploadVideoInfo, setUploadVideoInfo] = useState(null);
  const [isPreviewFree, setIsPreviewFree] = useState(false);
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const { courseId, lectureId } = useParams();
  const { data: lectureData } = useGetLectureByIdQuery(lectureId);
  const lecture = lectureData?.lecture;

  useEffect(() => {
    if (lecture) {
      setLectureTitle(lecture.lectureTitle);
      setIsPreviewFree(lecture.isPreviewFree);
      setUploadVideoInfo(lecture.videoInfo);
    }
  }, [lecture]);

  const [editLecture, { data, isLoading, error, isSuccess }] =
    useEditLectureMutation(lectureId);
  const [removeLecture, { data: removeData, isLoading: removeLoading, isSuccess: removeSuccess }] =
    useRemoveLectureMutation();

  const fileChangeHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    setMediaProgress(true);

    try {
      const res = await axios.post(`${MEDIA_API}/upload-video`, formData, {
        onUploadProgress: ({ loaded, total }) =>
          setUploadProgress(Math.round((loaded * 100) / total)),
      });

      if (res.data.success) {
        setUploadVideoInfo({
          videoUrl: res.data.data.url,
          publicId: res.data.data.public_id,
        });
        toast.success(res.data.message);
      }
    } catch {
      toast.error("Video upload failed");
    } finally {
      setMediaProgress(false);
    }
  };

  const editLectureHandler = async () => {
    await editLecture({
      lectureTitle,
      videoInfo: uploadVideoInfo,
      isPreviewFree,
      courseId,
      lectureId,
    });
  };

  const removeLectureHandler = async () => {
    await removeLecture(lectureId);
  };

  useEffect(() => {
    if (removeSuccess) toast.success(removeData.message);
  }, [removeSuccess]);

  useEffect(() => {
    if (isSuccess) toast.success(data.message);
    if (error) toast.error(error.data.message);
  }, [isSuccess, error]);

  return (
    <Card className="bg-gray-900 border border-gray-700 text-white">
      <CardHeader className="flex justify-between border-b border-gray-700 pb-2">
        <div>
          <CardTitle className="text-white">Edit Episode</CardTitle>
          <CardDescription className="text-gray-400">
            Make changes and click save when done.
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button
            disabled={removeLoading}
            variant="destructive"
            onClick={removeLectureHandler}
            className="disabled:opacity-50"
          >
            {removeLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
              </>
            ) : (
              "Remove Lecture"
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div>
          <Label className="text-white">Title</Label>
          <Input
            value={lectureTitle}
            onChange={(e) => setLectureTitle(e.target.value)}
            type="text"
            placeholder="Radhey Radhey"
            className="bg-gray-800 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500"
          />
        </div>

        <div>
          <Label className="text-white">
            Video <span className="text-red-500">*</span>
          </Label>
          <Input
            type="file"
            onChange={fileChangeHandler}
            accept="video/*"
            className="bg-gray-800 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500 w-fit"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            checked={isPreviewFree}
            onCheckedChange={setIsPreviewFree}
            id="preview-free"
            className="bg-gray-700"
          />
          <Label htmlFor="preview-free" className="text-white">
            Is this video FREE
          </Label>
        </div>

        {mediaProgress && (
          <div className="space-y-2">
            <Progress className="bg-gray-700" />
            <p className="text-gray-400">{uploadProgress}% uploaded</p>
          </div>
        )}

        <div>
          <Button
            disabled={isLoading}
            onClick={editLectureHandler}
            className="bg-yellow-600 hover:bg-yellow-700 text-black disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
              </>
            ) : (
              "Update Lecture"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default LectureTab;
