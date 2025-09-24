import { Job, User, Application, Notification } from '../types';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    salary: '$120k - $160k',
    tags: ['React', 'TypeScript', 'Remote'],
    description: 'Join our dynamic team building next-generation web applications. We\'re looking for a passionate frontend developer with expertise in React and modern web technologies.',
    requirements: ['5+ years React experience', 'TypeScript proficiency', 'Modern CSS frameworks'],
    benefits: ['Health insurance', 'Remote work', '401k matching', 'Unlimited PTO'],
    postedAt: '2024-01-15T10:00:00Z',
    externalUrl: 'https://techcorp.com/careers/frontend-dev',
    isRemote: true,
    experienceLevel: 'senior'
  },
  {
    id: '2',
    title: 'Product Manager',
    company: 'StartupXYZ',
    location: 'New York, NY',
    salary: '$100k - $140k',
    tags: ['Product', 'Strategy', 'Agile'],
    description: 'Lead product development for our innovative SaaS platform. Work closely with engineering and design teams to deliver exceptional user experiences.',
    requirements: ['3+ years product management', 'Agile methodology', 'Data-driven decision making'],
    benefits: ['Equity package', 'Health insurance', 'Learning budget', 'Flexible hours'],
    postedAt: '2024-01-14T14:30:00Z',
    externalUrl: 'https://startupxyz.com/jobs/pm',
    isRemote: false,
    experienceLevel: 'mid'
  },
  {
    id: '3',
    title: 'Full Stack Engineer',
    company: 'DevCo Solutions',
    location: 'Austin, TX',
    salary: '$90k - $130k',
    tags: ['Node.js', 'React', 'PostgreSQL', 'AWS'],
    description: 'Build scalable web applications from frontend to backend. Join a collaborative team working on cutting-edge projects for Fortune 500 clients.',
    requirements: ['Full stack development experience', 'Node.js and React', 'Database design', 'Cloud platforms'],
    benefits: ['Competitive salary', 'Stock options', 'Professional development', 'Team outings'],
    postedAt: '2024-01-13T09:15:00Z',
    externalUrl: 'https://devco.com/careers/fullstack',
    isRemote: true,
    experienceLevel: 'mid'
  },
  {
    id: '4',
    title: 'UX Designer',
    company: 'Design Studio Pro',
    location: 'Los Angeles, CA',
    salary: '$80k - $110k',
    tags: ['Figma', 'User Research', 'Prototyping'],
    description: 'Create intuitive and beautiful user experiences for mobile and web applications. Collaborate with product teams to solve complex design challenges.',
    requirements: ['3+ years UX design', 'Figma proficiency', 'User research experience', 'Portfolio required'],
    benefits: ['Creative environment', 'Design tools budget', 'Conference attendance', 'Flexible schedule'],
    postedAt: '2024-01-12T16:45:00Z',
    externalUrl: 'https://designstudio.com/jobs/ux',
    isRemote: false,
    experienceLevel: 'mid'
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'CloudTech Systems',
    location: 'Seattle, WA',
    salary: '$110k - $150k',
    tags: ['AWS', 'Kubernetes', 'Docker', 'CI/CD'],
    description: 'Manage and optimize cloud infrastructure for high-traffic applications. Implement robust CI/CD pipelines and ensure system reliability.',
    requirements: ['AWS certification preferred', 'Kubernetes experience', 'Infrastructure as Code', 'Monitoring tools'],
    benefits: ['Top-tier health insurance', 'Remote work options', 'Training budget', 'Performance bonuses'],
    postedAt: '2024-01-11T11:20:00Z',
    externalUrl: 'https://cloudtech.com/careers/devops',
    isRemote: true,
    experienceLevel: 'senior'
  },
  {
    id: '6',
    title: 'Junior Software Developer',
    company: 'CodeCraft Academy',
    location: 'Chicago, IL',
    salary: '$60k - $80k',
    tags: ['JavaScript', 'Python', 'Entry Level', 'Mentorship'],
    description: 'Perfect opportunity for new graduates or career changers. Join our supportive team and grow your skills while working on real-world projects.',
    requirements: ['Computer Science degree or bootcamp', 'Basic programming skills', 'Eagerness to learn', 'Problem-solving mindset'],
    benefits: ['Mentorship program', 'Learning resources', 'Career growth path', 'Team lunch'],
    postedAt: '2024-01-10T13:00:00Z',
    externalUrl: 'https://codecraft.com/jobs/junior-dev',
    isRemote: false,
    experienceLevel: 'entry'
  },
  {
    id: '7',
    title: 'Data Scientist',
    company: 'Analytics Pro',
    location: 'Boston, MA',
    salary: '$95k - $135k',
    tags: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
    description: 'Analyze complex datasets to drive business insights and build predictive models. Work with cross-functional teams to implement data-driven solutions.',
    requirements: ['Statistics or related degree', 'Python/R proficiency', 'Machine learning experience', 'SQL skills'],
    benefits: ['Research time', 'Conference budget', 'Latest hardware', 'Collaborative environment'],
    postedAt: '2024-01-09T08:30:00Z',
    externalUrl: 'https://analyticspro.com/careers/data-scientist',
    isRemote: true,
    experienceLevel: 'mid'
  },
  {
    id: '8',
    title: 'Mobile App Developer',
    company: 'AppWorks Studio',
    location: 'Miami, FL',
    salary: '$85k - $120k',
    tags: ['React Native', 'iOS', 'Android', 'Mobile'],
    description: 'Develop cross-platform mobile applications for diverse clients. Focus on performance, user experience, and modern mobile development practices.',
    requirements: ['React Native experience', 'Mobile app deployment', 'API integration', 'App store guidelines'],
    benefits: ['Device allowance', 'Flexible hours', 'Project variety', 'Skill development'],
    postedAt: '2024-01-08T15:45:00Z',
    externalUrl: 'https://appworks.com/jobs/mobile-dev',
    isRemote: false,
    experienceLevel: 'mid'
  },
  {
    id: '9',
    title: 'Backend Engineer',
    company: 'ServerSide Solutions',
    location: 'Denver, CO',
    salary: '$100k - $140k',
    tags: ['Node.js', 'MongoDB', 'API Design', 'Microservices'],
    description: 'Build robust backend systems and APIs that power our client applications. Focus on scalability, security, and performance optimization.',
    requirements: ['Backend development experience', 'Database design', 'API development', 'System architecture'],
    benefits: ['Technical challenges', 'Architecture input', 'Code ownership', 'Growth opportunities'],
    postedAt: '2024-01-07T12:15:00Z',
    externalUrl: 'https://serverside.com/careers/backend',
    isRemote: true,
    experienceLevel: 'mid'
  },
  {
    id: '10',
    title: 'QA Engineer',
    company: 'TestFirst Technologies',
    location: 'Portland, OR',
    salary: '$70k - $95k',
    tags: ['Automation', 'Testing', 'Selenium', 'Quality'],
    description: 'Ensure software quality through comprehensive testing strategies. Develop automated test suites and work closely with development teams.',
    requirements: ['Testing experience', 'Automation tools', 'Bug tracking systems', 'Attention to detail'],
    benefits: ['Quality focus', 'Tool training', 'Process improvement', 'Team collaboration'],
    postedAt: '2024-01-06T10:00:00Z',
    externalUrl: 'https://testfirst.com/jobs/qa',
    isRemote: false,
    experienceLevel: 'mid'
  },
  {
    id: '11',
    title: 'Technical Writer',
    company: 'DocuTech Corp',
    location: 'Remote',
    salary: '$65k - $90k',
    tags: ['Documentation', 'Technical Writing', 'Remote', 'API Docs'],
    description: 'Create clear, comprehensive documentation for developer tools and APIs. Work with engineering teams to make complex technical concepts accessible.',
    requirements: ['Technical writing experience', 'Developer documentation', 'Markdown/Git', 'Communication skills'],
    benefits: ['Fully remote', 'Writing tools', 'Flexible schedule', 'Impact on developer experience'],
    postedAt: '2024-01-05T14:20:00Z',
    externalUrl: 'https://docutech.com/careers/writer',
    isRemote: true,
    experienceLevel: 'mid'
  },
  {
    id: '12',
    title: 'Security Engineer',
    company: 'SecureNet Systems',
    location: 'Washington, DC',
    salary: '$120k - $170k',
    tags: ['Cybersecurity', 'Penetration Testing', 'Security Audits'],
    description: 'Protect our systems and client data through comprehensive security measures. Conduct security audits and implement best practices.',
    requirements: ['Security certifications', 'Penetration testing', 'Security frameworks', 'Risk assessment'],
    benefits: ['Security clearance support', 'Certification budget', 'Cutting-edge tools', 'High impact work'],
    postedAt: '2024-01-04T09:30:00Z',
    externalUrl: 'https://securenet.com/jobs/security',
    isRemote: false,
    experienceLevel: 'senior'
  }
];

export const mockUser: User = {
  id: 'user-1',
  name: 'Amreen',
  email: 'amreen@example.com',
  headline: 'Full Stack Developer passionate about creating impactful web applications',
  skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'PostgreSQL'],
  experiences: [
    {
      id: 'exp-1',
      company: 'Tech Solutions Inc.',
      position: 'Frontend Developer',
      startDate: '2022-01-01',
      endDate: '2023-12-31',
      description: 'Developed responsive web applications using React and TypeScript. Collaborated with design and backend teams to deliver high-quality user experiences.'
    },
    {
      id: 'exp-2',
      company: 'StartupCo',
      position: 'Junior Developer',
      startDate: '2020-06-01',
      endDate: '2021-12-31',
      description: 'Built full-stack applications using modern web technologies. Gained experience in agile development and continuous integration practices.'
    }
  ],
  certifications: ['AWS Certified Developer', 'React Professional Certificate'],
  autoApplyEnabled: false,
  preferences: {
    notifications: {
      email: true,
      push: true,
      applications: true,
      interviews: true,
      rejections: false
    },
    privacy: {
      profileVisible: true,
      salaryVisible: false
    },
    autoApply: {
      enabled: false,
      maxPerDay: 5,
      minSalary: 80000,
      preferredLocations: ['Remote', 'San Francisco', 'New York']
    }
  }
};

export const mockApplications: Application[] = [
  {
    id: 'app-1',
    jobId: '1',
    status: 'applied',
    appliedAt: '2024-01-15T12:00:00Z',
    updatedAt: '2024-01-15T12:00:00Z',
    notes: 'Applied through Jobeswipe'
  },
  {
    id: 'app-2',
    jobId: '3',
    status: 'shortlisted',
    appliedAt: '2024-01-13T15:30:00Z',
    updatedAt: '2024-01-14T10:00:00Z',
    companyResponse: 'We were impressed with your background and would like to schedule a phone screening.'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'shortlist',
    title: 'Application Update',
    message: 'You\'ve been shortlisted for Full Stack Engineer at DevCo Solutions!',
    timestamp: '2024-01-14T10:00:00Z',
    read: false,
    jobId: '3',
    applicationId: 'app-2'
  },
  {
    id: 'notif-2',
    type: 'application',
    title: 'Application Submitted',
    message: 'Your application for Senior Frontend Developer at TechCorp Inc. has been submitted.',
    timestamp: '2024-01-15T12:00:00Z',
    read: true,
    jobId: '1',
    applicationId: 'app-1'
  },
  {
    id: 'notif-3',
    type: 'interview',
    title: 'Interview Scheduled',
    message: 'Interview scheduled for Product Manager position at StartupXYZ on Jan 20th.',
    timestamp: '2024-01-13T16:00:00Z',
    read: false,
    jobId: '2'
  }
];