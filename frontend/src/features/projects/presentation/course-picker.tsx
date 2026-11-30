"use client";

import { useMemo, useState } from "react";
import { courses } from "../domain/courses";

export function CoursePicker() {
  const [semester, setSemester] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const semesterCourses = useMemo(
    () => courses.filter((course) => String(course.semester) === semester || course.alsoSemesters?.map(String).includes(semester)),
    [semester],
  );
  const hasSemesterCourses = semesterCourses.length > 0;

  return (
    <div>
      <label htmlFor="semester" className="mb-2 block text-sm font-medium text-[#244d43]">Semester</label>
      <select
        id="semester"
        value={semester}
        onChange={(event) => { setSemester(event.target.value); setSelectedCourse(""); }}
        className="h-12 w-full rounded-lg border border-[#637e69] bg-[#fffdf4] px-3.5 text-sm text-[#173b32] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]"
      >
        <option value="">Choose a semester</option>
        {[1, 2, 3, 4, 5, 6, 7].map((value) => <option key={value} value={value}>Semester {value}</option>)}
      </select>
      <input type="hidden" name="courseSemester" value={semester} />

      {semester ? <div className="mt-4">
        <label htmlFor="courseCode" className="mb-2 block text-sm font-medium text-[#244d43]">Related course</label>
        {hasSemesterCourses ? <select id="courseCode" name="courseCode" value={semesterCourses.some((course) => course.code === selectedCourse) ? selectedCourse : ""} onChange={(event) => setSelectedCourse(event.target.value)} className="h-12 w-full rounded-lg border border-[#637e69] bg-[#fffdf4] px-3.5 text-sm text-[#173b32] hover:border-[#315e50] focus:border-[#17463e] focus:outline-none focus:ring-2 focus:ring-[#4b8067]">
          <option value="">Not linked to a course</option>
          {semesterCourses.map((course) => <option key={course.code} value={course.code}>{course.code} · {course.name}</option>)}
        </select> : <p className="border border-[#a1b7a3] bg-[#e8f1e8] px-3.5 py-3 text-sm leading-6 text-[#456255]" role="status">No courses are listed for semester {semester} in this dataset. Choose another semester or submit without a course link.</p>}
      </div> : null}
      <p className="mt-2 text-xs leading-5 text-[#536b5d]">Course list: <a href="https://csugm.omahti.com/?kurikulum=%222026%22" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-[#8d482e]">CS UGM 2026 curriculum by OmahTI</a>.</p>
    </div>
  );
}
