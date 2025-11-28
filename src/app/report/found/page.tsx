/** @format */

import { ItemForm } from "@/components/ItemForm";

export default function ReportFoundPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-900">
          Report a Found Item
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Thank you for helping return a lost item! Please provide details
          below.
        </p>
      </div>
      <ItemForm type="FOUND" />
    </div>
  );
}
