"use client";
import { Controller } from "react-hook-form";
import { Recruiter_Share_Texts } from "@/lib/definitions";

/**
 * Props for RecruiterShareInput component.
 */
interface RecruiterShareInputProps {
  /** The react hook forms control object */
  control: any;
}

/**
 * Optional opt-in checkbox that lets the CV owner agree to have the CV passed to recruiters.
 * Bound to the `shareWithRecruiters` form field, which maps to the `publishable` column.
 * @param {RecruiterShareInputProps} props - The react hook forms props for the component.
 * @returns {JSX.Element} The component.
 */
export function RecruiterShareInput({ control }: RecruiterShareInputProps) {
  return (
    <Controller
      name="shareWithRecruiters"
      control={control}
      render={({ field }) => (
        <div className="flex flex-col rounded-md border border-gray-300 p-4 dark:border-gray-600">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="share-with-recruiters-checkbox"
              checked={!!field.value}
              onChange={(e) => field.onChange(e.target.checked)}
              className="mr-2 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              aria-describedby="share-with-recruiters-help"
            />
            <label
              htmlFor="share-with-recruiters-checkbox"
              className="text-base font-medium"
            >
              {Recruiter_Share_Texts.checkboxLabel}
            </label>
          </div>
          <p
            id="share-with-recruiters-help"
            className="ml-6 mt-1 text-sm text-gray-500 dark:text-gray-400"
          >
            {Recruiter_Share_Texts.helperText}
          </p>
        </div>
      )}
    />
  );
}
