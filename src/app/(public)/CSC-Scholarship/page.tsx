import type { Metadata } from "next";
import ScholarshipDirectory from "./ScholarshipDirectory";

export const metadata: Metadata = {
  title: "CSC Scholarship in China — Universities & Programmes | Globlearn Education",
  description:
    "Understand the Chinese Government Scholarship and explore university programme information for Bachelor’s, Master’s and PhD study in China.",
  keywords: [
    "CSC scholarship China",
    "Chinese Government Scholarship",
    "CSC scholarship Bachelor Master PhD",
    "CSC universities and majors",
    "study in China scholarship",
    "China Scholarship Council",
    "study in China universities",
    "Globlearn Education",
  ],
  alternates: { canonical: "https://globlearnedu.com/CSC-Scholarship" },
  openGraph: {
    title: "CSC Scholarship in China — Universities & Programmes | Globlearn Education",
    description:
      "Understand the Chinese Government Scholarship and explore university programme information across China.",
    url: "https://globlearnedu.com/CSC-Scholarship",
    siteName: "Globlearn Education",
    type: "website",
  },
};

export default function CSCScholarshipPage() {
  return <ScholarshipDirectory />;
}
