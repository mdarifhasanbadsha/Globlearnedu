import type { Metadata } from "next";
import ScholarshipDirectory from "./ScholarshipDirectory";

export const metadata: Metadata = {
  title: "CSC Scholarship in China — Master's Universities & Majors | Globlearn Education",
  description:
    "Explore Chinese Government Scholarship information and search a reference directory of 299 Chinese universities and 5,500+ Master's major listings by university, province, city and discipline.",
  keywords: [
    "CSC scholarship China",
    "Chinese Government Scholarship",
    "CSC scholarship Master's programs",
    "CSC universities and majors",
    "study in China scholarship",
    "China Scholarship Council",
    "Master's degree in China",
    "Globlearn Education",
  ],
  alternates: { canonical: "https://globlearnedu.com/CSC-Scholarship" },
  openGraph: {
    title: "CSC Scholarship — Master's Universities & Majors | Globlearn Education",
    description:
      "Understand the Chinese Government Scholarship and search Master's university and major listings across China.",
    url: "https://globlearnedu.com/CSC-Scholarship",
    siteName: "Globlearn Education",
    type: "website",
  },
};

export default function CSCScholarshipPage() {
  return <ScholarshipDirectory />;
}
