import { faculty } from "@/lib/cms/content";
import type { Program } from "@/lib/cms/content";

interface InstructorsSectionProps {
  program: Program;
}

export const InstructorsSection = ({ program }: InstructorsSectionProps) => {
  // Find related faculty by matching department
  const relatedFaculty = faculty.filter((f) =>
    program.name.toLowerCase().includes(f.department.toLowerCase().split(" ")[0]) ||
    f.department.toLowerCase().includes(program.name.toLowerCase().split(" ")[0])
  );

  if (relatedFaculty.length === 0) return null;

  return (
    <div className="space-y-4 mt-8 pt-8 border-t border-border">
      <h2 className="font-serif text-xl font-bold text-foreground">Our Instructors</h2>
      
      <p className="text-muted-foreground">
        Instructors in the {program.name} program are skilled professionals with specialized education and hands-on experience in the field.
      </p>

      <div className="space-y-3">
        {relatedFaculty.map((instructor) => (
          <div 
            key={instructor.id} 
            className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg"
          >
            <img
              src={instructor.image}
              alt={instructor.name}
              className="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-foreground">{instructor.name}</p>
              <p className="text-sm text-muted-foreground">{instructor.title}</p>
              <p className="text-xs text-muted-foreground">{instructor.department}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstructorsSection;
