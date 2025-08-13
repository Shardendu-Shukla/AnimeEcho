import React, { useState } from "react";
import Filter from "./Filter.jsx";
import SearchResult from "./SearchResult";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetSearchCourseQuery } from "@/features/api/courseApi";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query");
  const [selectedCategories, setSelectedCatgories] = useState([]);
  const [sortByPrice, setSortByPrice] = useState("");

  const { data, isLoading } = useGetSearchCourseQuery({
    searchQuery: query,
    categories: selectedCategories,
    sortByPrice,
  });

  const isEmpty = !isLoading && data?.courses.length === 0;

  const handleFilterChange = (categories, price) => {
    setSelectedCatgories(categories);
    setSortByPrice(price);
  };

  return (
    <div className="flex-1 mx-10 bg-black min-h-screen text-white py-10">
      <div className="mb-6">
        <h1 className="font-bold text-xl md:text-2xl">
          Results for “{query}”
        </h1>
        <p className="text-sm text-gray-400">
          Showing results for{" "}
          <span className="text-yellow-500 italic">{query}</span>
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        <div className="md:w-1/4">
          <Filter handleFilterChange={handleFilterChange} />
        </div>
        <div className="flex-1">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, idx) => (
              <CourseSkeleton key={idx} />
            ))
          ) : isEmpty ? (
            <CourseNotFound />
          ) : (
            data?.courses?.map((course) => (
              <SearchResult key={course._id} course={course} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;

const CourseNotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-40 bg-gray-900 p-6 rounded-lg">
    <AlertCircle className="text-red-500 h-16 w-16 mb-4" />
    <h1 className="font-bold text-2xl md:text-4xl text-white mb-2">
      Course Not Found
    </h1>
    <p className="text-gray-400 text-lg mb-4">
      Sorry, we couldn’t find the anime you’re looking for.
    </p>
    <Link to="/">
      <Button variant="outline" className="border-gray-700 text-white hover:bg-gray-800">
        Browse All Anime
      </Button>
    </Link>
  </div>
);

const CourseSkeleton = () => (
  <div className="flex flex-col md:flex-row justify-between border-b border-gray-700 py-6">
    <div className="h-32 w-full md:w-64 bg-gray-900">
      <Skeleton className="h-full w-full object-cover" />
    </div>

    <div className="flex flex-col gap-2 flex-1 px-4">
      <Skeleton className="h-6 w-3/4 bg-gray-800" />
      <Skeleton className="h-4 w-1/2 bg-gray-800" />
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-1/3 bg-gray-800" />
      </div>
      <Skeleton className="h-6 w-20 bg-gray-800 mt-2" />
    </div>

    <div className="flex flex-col items-end justify-between mt-4 md:mt-0">
      <Skeleton className="h-6 w-12 bg-gray-800" />
    </div>
  </div>
);
