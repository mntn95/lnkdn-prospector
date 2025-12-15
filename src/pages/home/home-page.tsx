import React, { useState, useMemo } from 'react';
import { MainLayout } from '../../components/templates/main-layout/main-layout';
import { Header } from '../../components/organisms/header/header';
import { JobList } from '../../components/organisms/job-list/job-list';
import { Pagination } from '../../components/organisms/pagination/pagination';
import { Job } from '../../types/job.types';

// Mock data for demonstration
const generateMockJobs = (): Job[] => {
  const titles = [
    'Senior Full Stack Engineer',
    'Frontend Developer',
    'Backend Python Developer',
    'DevOps Engineer',
    'Data Scientist',
    'Machine Learning Engineer',
    'Cloud Architect',
    'UI/UX Designer',
    'Product Manager',
    'Security Engineer',
    'Mobile Developer (React Native)',
    'Systems Administrator',
    'Site Reliability Engineer',
    'Blockchain Developer',
    'QA Automation Engineer',
    'Technical Writer',
    'Database Administrator',
    'Network Engineer',
    'AI Research Scientist',
    'Embedded Systems Engineer'
  ];

  const companies = [
    'TechCorp Industries',
    'Quantum Dynamics',
    'CyberSolutions Inc',
    'NeoTech Labs',
    'Digital Frontiers',
    'Matrix Systems',
    'Apex Technologies',
    'FutureSoft Corporation'
  ];

  const tags = [
    ['React', 'TypeScript', 'Node.js'],
    ['Python', 'Django', 'PostgreSQL'],
    ['AWS', 'Docker', 'Kubernetes'],
    ['Machine Learning', 'TensorFlow', 'Python'],
    ['JavaScript', 'Vue.js', 'CSS'],
    ['Java', 'Spring Boot', 'Microservices'],
    ['Go', 'gRPC', 'Redis'],
    ['React Native', 'iOS', 'Android'],
    ['Figma', 'Sketch', 'Adobe XD'],
    ['Jenkins', 'GitLab CI', 'Terraform']
  ];

  const descriptions = [
    'Join our innovative team to build cutting-edge solutions that power the future of technology. We are looking for passionate individuals who thrive in fast-paced environments and love solving complex problems.',
    'Work on revolutionary products that impact millions of users worldwide. Our culture emphasizes creativity, collaboration, and continuous learning in a supportive environment.',
    'Be part of a dynamic team pushing the boundaries of what\'s possible. We offer competitive compensation, flexible work arrangements, and opportunities for professional growth.',
    'Help us build scalable systems that handle massive amounts of data. You\'ll work with the latest technologies and collaborate with world-class engineers.',
    'Contribute to open-source projects and work on challenging technical problems. We value innovation and provide the resources you need to succeed.'
  ];

  const jobs: Job[] = [];

  for (let i = 0; i < 47; i++) {
    const daysAgo = Math.floor(Math.random() * 60);
    const postedDate = new Date();
    postedDate.setDate(postedDate.getDate() - daysAgo);

    jobs.push({
      id: `job-${i + 1}`,
      title: `${titles[i % titles.length]} at ${companies[Math.floor(Math.random() * companies.length)]}`,
      salary: Math.random() > 0.3 ? Math.floor(Math.random() * 150000) + 70000 : undefined,
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      postedDate: postedDate.toISOString(),
      tags: tags[Math.floor(Math.random() * tags.length)],
      url: `https://example.com/jobs/${i + 1}`
    });
  }

  return jobs;
};

const JOBS_PER_PAGE = 9;

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading] = useState(false);

  const allJobs = useMemo(() => generateMockJobs(), []);

  // Filter jobs based on search query
  const filteredJobs = useMemo(() => {
    if (!searchQuery.trim()) {
      return allJobs;
    }

    const query = searchQuery.toLowerCase();
    return allJobs.filter((job) => {
      return (
        job.title.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query) ||
        job.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [allJobs, searchQuery]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);
  const startIndex = (currentPage - 1) * JOBS_PER_PAGE;
  const endIndex = startIndex + JOBS_PER_PAGE;
  const currentJobs = filteredJobs.slice(startIndex, endIndex);

  // Reset to page 1 when search query changes
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSearchClear = () => {
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MainLayout>
      <Header
        searchValue={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchClear={handleSearchClear}
        isSearchLoading={isLoading}
        totalJobs={filteredJobs.length}
      />

      <main className="container mx-auto px-4 py-8">
        <JobList
          jobs={currentJobs}
          isLoading={isLoading}
          searchQuery={searchQuery}
        />

        {filteredJobs.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            isLoading={isLoading}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-cyan-500/20 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            LNKDN-PROSPECTOR v1.0 | Advanced Job Intelligence System
          </p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <div className="h-1 w-1 bg-green-400 rounded-full animate-pulse" aria-hidden="true" />
            <p className="text-xs text-cyan-500/70">System Online</p>
          </div>
        </div>
      </footer>
    </MainLayout>
  );
};
