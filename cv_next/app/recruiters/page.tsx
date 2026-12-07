import { Metadata } from "next";
import { getRecruiterSharedCvs } from "@/server/api/cvs";
import { RecruiterPoolTable } from "./components/recruiterPoolTable";

// Always render per request: the list depends on the signed-in staff member and current consent.
export const dynamic = "force-dynamic";

/**
 * The function handles the tab name generation.
 * @returns {Promise<Metadata>} The metadata object.
 */
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Recruiter Pool",
  };
}

/**
 * Staff-only page (admins and moderators, enforced in middleware) listing every CV
 * whose owner opted in to having it passed to recruiters.
 * @returns {Promise<JSX.Element>} The recruiter pool page.
 */
export default async function Page() {
  const sharedCvs = await getRecruiterSharedCvs();

  return (
    <main className="flex flex-col items-center p-6 py-5">
      <h1 className="mb-2 text-3xl font-bold">Recruiter Pool</h1>
      <p className="mb-6 max-w-2xl text-center text-gray-500 dark:text-gray-400">
        CVs whose owners agreed to be passed to recruiters and partner
        companies. Owners can withdraw consent at any time, so export a fresh
        list each time you send CVs out.
      </p>
      {sharedCvs.ok ? (
        <RecruiterPoolTable cvs={sharedCvs.val} />
      ) : (
        <p className="text-red-500">Could not load shared CVs.</p>
      )}
    </main>
  );
}
