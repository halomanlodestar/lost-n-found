/** @format */

import Link from "next/link";
import { notFound } from "next/navigation";
import { getItem } from "../../actions";
import { MapPin, Calendar, Tag, Mail, User } from "lucide-react";

export default async function ItemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { item } = await getItem(id);

  if (!item) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          href="/items"
          className="text-indigo-600 hover:text-indigo-500 font-medium flex items-center"
        >
          &larr; Back to Browse
        </Link>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{item.title}</h1>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Reported on {new Date(item.createdAt).toLocaleDateString()}
            </p>
          </div>
          <span
            className={`inline-flex items-center px-4 py-1 rounded-full text-sm font-medium ${
              item.type === "LOST"
                ? "bg-red-100 text-red-800"
                : "bg-green-100 text-green-800"
            }`}
          >
            {item.type}
          </span>
        </div>

        {item.imageUrl && (
          <div className="border-t border-gray-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-96 object-cover"
            />
          </div>
        )}

        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-gray-500">Description</dt>
              <dd className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">
                {item.description || "No description provided."}
              </dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <Tag className="h-4 w-4 mr-1" /> Category
              </dt>
              <dd className="mt-1 text-sm text-gray-900">{item.category}</dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <Calendar className="h-4 w-4 mr-1" /> Date{" "}
                {item.type === "LOST" ? "Lost" : "Found"}
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                {new Date(item.date).toLocaleDateString()}
              </dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <MapPin className="h-4 w-4 mr-1" /> Location
              </dt>
              <dd className="mt-1 text-sm text-gray-900">{item.location}</dd>
            </div>

            <div className="sm:col-span-2 border-t border-gray-100 pt-6 mt-2">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Contact Information
              </h3>
              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                {item.contactName && (
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500 flex items-center">
                      <User className="h-4 w-4 mr-1" /> Name
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {item.contactName}
                    </dd>
                  </div>
                )}
                {item.contactEmail && (
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500 flex items-center">
                      <Mail className="h-4 w-4 mr-1" /> Email
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      <a
                        href={`mailto:${item.contactEmail}`}
                        className="text-indigo-600 hover:text-indigo-500"
                      >
                        {item.contactEmail}
                      </a>
                    </dd>
                  </div>
                )}
                {!item.contactName && !item.contactEmail && (
                  <div className="sm:col-span-2">
                    <p className="text-sm text-gray-500 italic">
                      No contact information provided.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
