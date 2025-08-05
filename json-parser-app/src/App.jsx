import React, { useState } from "react";
import { BookOpen, CheckCircle, MapPin, Users, Building, Award } from "lucide-react";

const JsonParser = () => {
  // Sample data for demonstration
  const data =[{"title":{"type":"h2","value":"Organization Profile"},"icon":null,"description":null,"renderType":"flex","orientation":"column","col":null,"type":"card","collapsed":null,"components":[{"orientation":"block","icon":null,"type":"text","content":[{"data":["Preserves unimpaired the natural and cultural resources and values of the National Park System for the enjoyment, education, and inspiration of this and future generations through cooperative efforts with partners to extend benefits of natural and cultural resource conservation and outdoor recreation throughout the nation."],"type":"text","style":"normal"}]}],"subBlocks":[]},{"title":null,"icon":null,"description":null,"renderType":"grid","col":2,"type":"card","collapsed":null,"components":[{"orientation":"block","icon":null,"type":"text","content":[{"data":["NTEE Code"],"type":"text","style":"bold"},{"data":["B30"],"type":"text","syle":"normal"}]},{"orientation":"block","icon":null,"type":"text","content":[{"data":["Established"],"type":"text","style":"bold"},{"data":["1916"],"type":"text","syle":"normal"}]},{"orientation":"block","icon":null,"type":"text","content":[{"data":["Headquarters Address"],"type":"text","style":"bold"},{"data":["1849 C Street NW, Washington, DC 20240, Usa"],"type":"text","syle":"normal"}]},{"description":null,"orientation":"block","icon":null,"type":"text","content":[{"data":["Website"],"type":"text","style":"bold"},{"data":["https://www.nps.gov/"],"type":"link","style":"normal"}]}],"subBlocks":[]},{"title":{"type":"h2","value":"Locations They Work In"},"icon":null,"description":null,"renderType":"flex","orientation":"row","col":null,"type":"accordion","collapsed":true,"components":[{"orientation":"block","icon":null,"type":"badge","content":[{"data":["United States","District of Columbia (Washington, D.C.)","Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming","ASM","VIR","GUM","MNP"],"type":"text","style":"normal"}]}],"subBlocks":[]},{"title":{"type":"h2","value":"Types of Organizations Funded"},"description":null,"icon":null,"renderType":"flex","orientation":"column","col":null,"type":"accordion","collapsed":true,"components":[{"orientation":"block","icon":null,"type":"unOrderedList","content":[{"data":["Federal Government Agencies","State And Local Government Agencies","Nonprofit Historic Preservation Organizations","Educational Institutions And Universities","Indigenous Tribes And Tribal Organizations"],"type":"text","style":"normal"}]}],"subBlocks":[]},{"title":{"type":"h2","value":"Types of Programs Funded"},"description":null,"icon":null,"renderType":"flex","orientation":"column","col":null,"type":"accordion","collapsed":true,"components":[{"orientation":"block","icon":null,"type":"unOrderedList","content":[{"data":["Historic Preservation And Cultural Heritage","Natural Resource Conservation And Protection","Visitor Services And Educational Programs","Infrastructure Maintenance And Development","Community Engagement And Partnership Initiatives"],"type":"text","style":"normal"}]}],"subBlocks":[]},{"title":{"type":"h2","value":"Past Grantee Snapshot"},"description":null,"icon":null,"renderType":"flex","orientation":"column","col":null,"type":"accordion","collapsed":true,"components":[],"subBlocks":[{"title":null,"icon":null,"description":null,"renderType":"flex","orientation":"column","col":null,"type":"card","collapsed":null,"components":[{"orientation":"inline","icon":null,"type":"text","content":[{"data":["Grantee: "],"type":"text","style":"bold"},{"data":["Various National Park Partnerships"],"type":"text","style":"normal"}]},{"orientation":"inline","icon":null,"type":"text","content":[{"data":["Year: "],"type":"text","style":"bold"},{"data":["2024"],"type":"text","style":"normal"}]},{"orientation":"inline","icon":null,"type":"text","content":[{"data":["Amount: "],"type":"text","style":"bold"},{"data":[15000000],"type":"text","style":"normal"}]},{"orientation":"inline","icon":null,"type":"text","content":[{"data":["Purpose: "],"type":"text","style":"bold"},{"data":["Partnership projects leveraging private funds under the centennial challenge program for park improvements and conservation."],"type":"text","style":"normal"}]}],"subBlocks":[]}]},{"title":{"type":"h2","value":"Leadership"},"icon":null,"description":null,"renderType":"flex","orientation":"column","col":null,"type":"accordion","collapsed":true,"components":[{"orientation":"block","icon":null,"type":"unOrderedList","content":[{"data":["Jessica Bowron, (Acting Director)","Frank Lands, (Deputy Director, Operations)","Aaron Dowe, (Acting Deputy Director)"],"type":"text","style":"normal"}]}],"subBlocks":[]}]
  const getIcon = (iconType) => {
    const iconMap = {
      "book": <BookOpen className="w-5 h-5" />,
      "book-open-text": <BookOpen className="w-5 h-5" />,
      "tick": <CheckCircle className="w-5 h-5" />,
      "circle-check": <CheckCircle className="w-5 h-5" />,
      "map-pin": <MapPin className="w-5 h-5" />,
      "users": <Users className="w-5 h-5" />,
      "building": <Building className="w-5 h-5" />,
      "award": <Award className="w-5 h-5" />
    };
    return iconMap[iconType] || <BookOpen className="w-5 h-5" />;
  };

  const renderContent = (content) => {
    if (!content) return null;

    return content.map((item, index) => {
      if (item.type === "text") {
        const className = item.style === "bold"
          ? "font-semibold text-gray-900"
          : "text-gray-700";

        // Since data is always an array, join the array elements
        const displayData = item.data.join(", ");

        return (
          <span key={index} className={`${className} mr-1`}>
            {displayData}
          </span>
        );
      } else if (item.type === "link") {
        // For links, take the first element of the data array
        const linkUrl = item.data[0];
        const url = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;
        return (
          <a
            key={index}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-700 hover:underline break-words transition-colors duration-200 font-medium"
          >
            {linkUrl}
          </a>
        );
      }
      return null;
    });
  };

  const renderComponent = (component, index) => {
    if (!component || typeof component !== "object") return null;
    if (component === 1) return null;

    const orientationClass = component.orientation === "inline" 
      ? "flex flex-wrap gap-2 items-baseline" 
      : "block";

    switch (component.type) {
      case "text":
        return (
          <div key={index} className={`${orientationClass} mb-3 leading-relaxed`}>
            {renderContent(component.content)}
          </div>
        );

      case "unOrderedList":
        return (
          <ul key={index} className="space-y-2 text-gray-700">
            {component.content.map((item, listIndex) => {
              console.log("\nITEM: ", item, "\n")
              // Since data is always an array, iterate through all items
              return item.data.map((listItem, itemIndex) => (
                <li key={`${listIndex}-${itemIndex}`} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                  <span className="flex-1 leading-relaxed">{listItem}</span>
                </li>
              ));
            })}
          </ul>
        );

      case "badge":
        return (
          <div key={index} className="flex flex-wrap gap-2">
            {component.content.map((item, badgeIndex) => {
              // Since data is always an array, map through all badges
              return item.data.map((badge, bIndex) => (
                <span 
                  key={`${badgeIndex}-${bIndex}`}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200"
                >
                  <MapPin className="w-3 h-3 mr-1" />
                  {badge}
                </span>
              ));
            })}
          </div>
        );

      default:
        return null;
    }
  };

  const renderBlock = (block, index) => {
    // Handle grid layout with proper column classes
    let containerClass = "flex gap-6";
    
    if (block.renderType === "grid") {
      const cols = block.col || 1;
      const gridCols = {
        1: "grid-cols-1",
        2: "grid-cols-1 md:grid-cols-2",
        3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      };
      containerClass = `grid gap-4 ${gridCols[cols] || "grid-cols-1"}`;
    } else if (block.orientation === "column") {
      containerClass = "flex flex-col gap-4";
    } else if (block.orientation === "row") {
      containerClass = "flex flex-wrap gap-4";
    }

    // Enhanced styling for different block types
    const isMainProfile = block.title?.value === "Organization Profile";
    const blockStyle = isMainProfile
      ? "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-blue-200 shadow-lg"
      : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-md";

    return (
      <div
        key={index}
        className={`${blockStyle} border rounded-xl transition-all duration-300 p-6 group relative overflow-hidden`}
      >
        {/* Background pattern for main profile */}
        {isMainProfile && (
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-purple-200"></div>
          </div>
        )}
        
        <div className="relative z-10">
          {/* Header with title and icon */}
          {(block.title || block.icon) && (
            <div className="flex items-center gap-3 mb-5">
              {block.icon && (
                <div className="bg-white rounded-lg p-2.5 shadow-sm group-hover:shadow-md transition-all duration-300 border border-gray-100 text-blue-600">
                  {getIcon(block.icon)}
                </div>
              )}
              {block.title && (
                block.title.type === "h2" ? (
                  <h2 className="text-xl font-bold text-gray-900 tracking-tight">
                    {block.title.value}
                  </h2>
                ) : (
                  <h3 className="text-lg font-semibold text-gray-800">
                    {block.title.value}
                  </h3>
                )
              )}
            </div>
          )}

          {/* Description */}
          {block.description && (
            <p className="text-gray-600 mb-5 leading-relaxed">{block.description}</p>
          )}

          {/* Components */}
          {block.components && block.components.length > 0 && (
            <div className={containerClass}>
              {block.components.map((component, compIndex) =>
                renderComponent(component, compIndex)
              )}
            </div>
          )}

          {/* Sub Blocks */}
          {block.subBlocks?.length > 0 && (
            <div className="mt-6 space-y-4">
              {block.subBlocks.map((subBlock, subIndex) => (
                <div 
                  key={`${index}-${subIndex}`} 
                  className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-5 border border-gray-100 shadow-sm"
                >
                  {subBlock.components?.map((component, compIndex) => (
                    <div key={compIndex} className="mb-2 last:mb-0">
                      {renderComponent(component, compIndex)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* Empty state for blocks with no content */}
          {(!block.components || block.components.length === 0) && 
           (!block.subBlocks || block.subBlocks.length === 0) && (
            <p className="text-gray-500 italic">No information available</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      {/* Enhanced Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 rounded-lg p-2">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                Foundation Profile
              </h1>
              <p className="text-gray-600 mt-1">
                Morris & Gwendolyn Cafritz Foundation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="space-y-6">
          {data.map((block, index) => renderBlock(block, index))}
        </div>
        
        {/* Enhanced Footer */}
        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1 max-w-32"></div>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1 max-w-32"></div>
          </div>
          <p className="text-sm text-gray-500 font-medium">End of Profile</p>
        </div>
      </div>
    </div>
  );
};

export default JsonParser;