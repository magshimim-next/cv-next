"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import Categories from "@/types/models/categories";
import { encodeValue } from "@/lib/utils";
import type { RecruiterSharedCv } from "@/server/api/cvs";

/**
 * Escapes a single value for a CSV cell.
 * @param {string} value - The raw cell value.
 * @returns {string} The value quoted and escaped for CSV.
 */
function toCsvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

/**
 * Table of CVs shared with recruiters, with a category filter and CSV export.
 * @param {{ cvs: RecruiterSharedCv[] }} props - The shared CVs to display.
 * @returns {JSX.Element} The component.
 */
export function RecruiterPoolTable({ cvs }: { cvs: RecruiterSharedCv[] }) {
  const [category, setCategory] = useState<string>("");

  const filtered = useMemo(
    () =>
      category
        ? cvs.filter((cv) => (cv.cv_categories as string[]).includes(category))
        : cvs,
    [cvs, category]
  );

  const exportCsv = () => {
    const header = ["Name", "Email", "Phone", "Categories", "Updated", "CV"];
    const rows = filtered.map((cv) => [
      cv.owner?.display_name ?? "",
      cv.owner?.email ?? "",
      cv.owner?.phone_number ?? "",
      (cv.cv_categories as string[]).join(" "),
      new Date(cv.updated_at).toISOString().slice(0, 10),
      cv.document_link,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map(toCsvCell).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `recruiter-pool-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-6xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <label htmlFor="recruiter-category-filter" className="font-medium">
            Category
          </label>
          <select
            id="recruiter-category-filter"
            className="rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-theme-800"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All</option>
            {Categories.values.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
          <span className="text-sm text-gray-500" data-testid="pool-count">
            {filtered.length} CV{filtered.length === 1 ? "" : "s"}
          </span>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={filtered.length === 0}
          className="rounded-md bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 disabled:opacity-40"
        >
          Export CSV
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-gray-500">
          No CVs have been shared with recruiters yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow-md">
          <table className="w-full border border-gray-300 bg-white text-left dark:border-gray-700 dark:bg-black">
            <thead className="bg-gray-100 text-sm uppercase text-gray-700 dark:bg-gray-900 dark:text-gray-300">
              <tr>
                <th className="border p-3">Name</th>
                <th className="border p-3">Email</th>
                <th className="border p-3">Phone</th>
                <th className="border p-3">Categories</th>
                <th className="border p-3">Updated</th>
                <th className="border p-3">CV</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((cv) => (
                <tr key={cv.unique_cv_id}>
                  <td className="border p-3 font-medium">
                    {cv.owner?.username ? (
                      <Link
                        className="hover:underline"
                        href={`/profile/${cv.owner.username}`}
                      >
                        {cv.owner.display_name}
                      </Link>
                    ) : (
                      cv.owner?.display_name
                    )}
                  </td>
                  <td className="border p-3">{cv.owner?.email}</td>
                  <td className="border p-3">{cv.owner?.phone_number}</td>
                  <td className="border p-3">
                    {(cv.cv_categories as string[])
                      .map((c) => `#${c}`)
                      .join(" ")}
                  </td>
                  <td className="whitespace-nowrap border p-3">
                    {new Date(cv.updated_at).toISOString().slice(0, 10)}
                  </td>
                  <td className="border p-3">
                    <Link
                      className="text-blue-600 hover:underline"
                      href={`/cv/${encodeValue(cv.unique_cv_id)}`}
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
