import { Edit } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const Lecture = ({ lecture, courseId, index }) => {
  const navigate = useNavigate();
  const goToUpdateLecture = () => {
    navigate(`${lecture._id}`);
  };

  return (
    <div className="flex items-center justify-between bg-gray-900 px-4 py-2 rounded-md my-2 border border-gray-700 hover:bg-gray-800">
      <h1 className="font-bold text-white">
        Episode&nbsp;-&nbsp;{index + 1}:&nbsp;{lecture.lectureTitle}
      </h1>
      <Edit
        onClick={goToUpdateLecture}
        size={20}
        className="cursor-pointer text-white hover:text-yellow-500"
      />
    </div>
  );
};

export default Lecture;
