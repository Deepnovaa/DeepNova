export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
export interface Job { id: string; title: string; department: string; location: string; employmentType: EmploymentType; description: string; postedAt: string; }
