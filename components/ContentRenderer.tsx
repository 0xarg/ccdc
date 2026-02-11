"use client";
import { ContentBlock } from "@/data/howToApplyContent";
import { Mail, Phone, Globe } from "lucide-react";

interface ContentRendererProps {
  sections: ContentBlock[];
}

export default function ContentRenderer({ sections }: ContentRendererProps) {
  const renderContentBlock = (block: ContentBlock, index: number) => {
    switch (block.type) {
      case 'heading':
        const level = block.level || 2;
        const headingClasses = level === 2 
          ? "font-serif text-3xl font-bold mb-4"
          : "text-xl font-semibold mb-3";
        
        const headingContent = block.content;
        
        if (level === 2) {
          return <h2 key={index} className={headingClasses}>{headingContent}</h2>;
        } else if (level === 3) {
          return <h3 key={index} className={headingClasses}>{headingContent}</h3>;
        } else if (level === 4) {
          return <h4 key={index} className={headingClasses}>{headingContent}</h4>;
        } else {
          return <h1 key={index} className={headingClasses}>{headingContent}</h1>;
        }

      case 'paragraph':
        return (
          <p key={index} className="text-muted-foreground mb-4">
            {block.content}
          </p>
        );

      case 'note':
        return (
          <div key={index} className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 mb-4">
            <p className="text-sm text-muted-foreground">{block.content}</p>
          </div>
        );

      case 'steps':
        return (
          <div key={index} className="mb-6">
            <h3 className="text-xl font-semibold mb-3">{block.content}</h3>
            {block.items && (
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                {block.items.map((item, idx) => (
                  <li key={idx}>{item.content}</li>
                ))}
              </ul>
            )}
          </div>
        );

      case 'list':
        return (
          <ul key={index} className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
            {block.items?.map((item, idx) => (
              <li key={idx}>{item.content}</li>
            ))}
          </ul>
        );

      case 'table':
        if (!block.tableData) return null;
        return (
          <div key={index} className="overflow-x-auto mb-6">
            <table className="min-w-full border-collapse border border-border">
              <thead>
                <tr className="bg-muted">
                  {block.tableData.headers.map((header, idx) => (
                    <th key={idx} className="border border-border px-4 py-2 text-left font-semibold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.tableData.rows.map((row, rowIdx) => (
                  <tr key={rowIdx} className="hover:bg-muted/50">
                    {block.tableData!.headers.map((header, cellIdx) => (
                      <td key={cellIdx} className="border border-border px-4 py-2 text-sm text-muted-foreground">
                        {row[header]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'contact':
        if (!block.contactInfo) return null;
        const { name, title, address, phone, email, homepage } = block.contactInfo;
        return (
          <div key={index} className="bg-muted/30 rounded-lg p-4 mb-4">
            <h4 className="font-semibold mb-2">{name}</h4>
            {title && <p className="text-sm text-muted-foreground mb-2">{title}</p>}
            {address && <p className="text-sm text-muted-foreground mb-2">📍 {address}</p>}
            <div className="space-y-1">
              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <Phone className="w-4 h-4" />
                  {phone}
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <Mail className="w-4 h-4" />
                  {email}
                </a>
              )}
              {homepage && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Globe className="w-4 h-4" />
                  {homepage}
                </p>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {sections.map((section, index) => renderContentBlock(section, index))}
    </div>
  );
}
