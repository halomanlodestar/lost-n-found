/** @format */

import Link from "next/link";
import { MapPin, Calendar } from "lucide-react";

interface ItemCardProps {
  id: string;
  type: "LOST" | "FOUND";
  title: string;
  description?: string | null;
  category: string;
  location: string;
  date: Date;
  imageUrl?: string | null;
}

export function ItemCard({
  id,
  type,
  title,
  description,
  category,
  location,
  date,
  imageUrl,
}: ItemCardProps) {
  return (
    <Link href={`/items/${id}`} className="block group">
      <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200 border border-gray-100">
        {imageUrl && (
          <div className="h-48 w-full bg-gray-200 relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="p-4">
          <div className="flex justify-between items-start">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                type === "LOST"
                  ? "bg-red-100 text-red-800"
                  : "bg-green-100 text-green-800"
              }`}
            >
              {type}
            </span>
            <span className="text-xs text-gray-500">{category}</span>
          </div>
          <h3 className="mt-2 text-lg font-medium text-gray-900 group-hover:text-indigo-600 truncate">
            {title}
          </h3>
          <p className="mt-1 text-sm text-gray-500 line-clamp-2">
            {description || "No description provided."}
          </p>
          <div className="mt-4 flex items-center text-sm text-gray-500 space-x-4">
            <div className="flex items-center">
              <MapPin className="shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
              <span className="truncate max-w-[100px]">{location}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
              <span>{new Date(date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
