import React from "react";
import { Calendar, ExternalLink, DollarSign } from "lucide-react";
import type { Job } from "../../../types/job";
import { Heading } from "../../atoms/typography/heading";
import { Text } from "../../atoms/typography/text";

export interface JobCardProps {
  job: Job;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const formatSalary = (salary: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(salary);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  const handleCardClick = () => {
    if (job.url) {
      window.open(job.url, "_blank", "noopener,noreferrer");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && job.url) {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <article
      className={`group relative bg-gradient-to-br from-gray-900 to-gray-950 border border-cyan-500/20 rounded-lg p-6 transition-all duration-300 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20 hover:scale-[1.02] h-full flex flex-col ${
        job.url ? "cursor-pointer" : ""
      }`}
      onClick={job.url ? handleCardClick : undefined}
      onKeyDown={job.url ? handleKeyDown : undefined}
      tabIndex={job.url ? 0 : undefined}
      role={job.url ? "button" : undefined}
      aria-label={job.url ? `View job: ${job.title}` : undefined}
    >
      {/* Decorative corner accents */}
      <div
        className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-500/30 rounded-tl-lg"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-500/30 rounded-br-lg"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <Heading
            level={3}
            className="text-xl group-hover:text-cyan-400 transition-colors duration-200"
          >
            {job.title}
          </Heading>
          {job.url && (
            <ExternalLink
              className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0 ml-2"
              size={18}
              aria-hidden="true"
            />
          )}
        </div>

        {/* Salary */}
        {job.salary && (
          <div className="flex items-center gap-2 mb-3">
            <DollarSign
              className="text-green-400"
              size={18}
              aria-hidden="true"
            />
            <Text variant="body" className="text-green-400">
              {formatSalary(job.salary)}
            </Text>
          </div>
        )}

        {/* Description */}
        <Text variant="body" className="mb-4 line-clamp-3 flex-1">
          {job.description}
        </Text>

        {/* Tags */}
        {job.tags && job.tags.length > 0 && (
          <div
            className="flex flex-wrap gap-2 mb-4"
            role="list"
            aria-label="Job tags"
          >
            {job.tags.map((tag, index) => (
              <span
                key={`${job.id}-tag-${index}`}
                className="px-2 py-1 text-xs bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded"
                role="listitem"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Posted Date */}
        <div className="flex items-center gap-2">
          <Calendar className="text-gray-500" size={14} aria-hidden="true" />
          <Text variant="small" className="text-gray-500">
            Posted {formatDate(job.postedDate)}
          </Text>
        </div>
      </div>

      {/* Hover glow effect */}
      <div
        className="absolute inset-0 rounded-lg bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        aria-hidden="true"
      />
    </article>
  );
};
