import type { Metadata } from "next";
import { getProgramById } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo";

interface ProgramLayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

interface ProgramMetadataProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProgramMetadataProps): Promise<Metadata> {
  const { id } = await params;
  const program = getProgramById(id);

  if (!program) {
    return pageMetadata({
      title: "Program Not Found",
      description: "The requested program could not be found at Columbia College DC.",
      path: `/program/${id}`,
    });
  }

  return pageMetadata({
    title: `${program.name} Program`,
    description: program.shortDescription,
    path: `/program/${program.id}`,
    keywords: [program.name, program.studyType, ...program.careerPaths],
  });
}

export default function ProgramDetailLayout({ children }: ProgramLayoutProps) {
  return children;
}
