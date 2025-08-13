import { Checkbox } from "@/components/ui/checkbox";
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
import { Separator } from "@/components/ui/separator";
import React, { useState } from "react";

const categories = [
  { id: "nextjs", label: "Naruto" },
  { id: "data science", label: "Your Name" },
  { id: "frontend development", label: "Jujutsu Kaisen" },
];

const Filter = ({ handleFilterChange }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortByPrice, setSortByPrice] = useState("");

  const handleCategoryChange = (categoryId) => {
    setSelectedCategories((prev) => {
      const next = prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId];
      handleFilterChange(next, sortByPrice);
      return next;
    });
  };

  const selectByPriceHandler = (value) => {
    setSortByPrice(value);
    handleFilterChange(selectedCategories, value);
  };

  return (
    <div className="w-full md:w-[20%] bg-gray-900 border border-gray-700 rounded p-4 text-white">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-lg">Filter Options</h1>
        <Select onValueChange={selectByPriceHandler}>
          <SelectTrigger className="bg-gray-800 text-white border-gray-700 focus:ring-yellow-500 focus:border-yellow-500">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 text-white border-gray-700">
            <SelectGroup>
              <SelectLabel className="text-white">Sort by price</SelectLabel>
              <SelectItem value="low">Low to High</SelectItem>
              <SelectItem value="high">High to Low</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <Separator className="my-4 border-gray-700" />

      <div>
        <h1 className="font-semibold mb-2 text-white">CATEGORY</h1>
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center space-x-2 my-2">
            <Checkbox
              id={cat.id}
              className="bg-gray-800 border-gray-700 checked:bg-yellow-600"
              onCheckedChange={() => handleCategoryChange(cat.id)}
            />
            <Label htmlFor={cat.id} className="text-sm text-white font-medium">
              {cat.label}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Filter;
