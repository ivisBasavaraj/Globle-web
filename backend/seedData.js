// seedData.js - Script to populate database with sample data
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const { connectDB } = require('./config/db');
const User = require('./models/User');
const Job = require('./models/Job');
const Application = require('./models/Application');
const bcrypt = require('bcryptjs');

const seedData = async () => {
  try {
    console.log('Connecting to database...');
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tale_global';
    await connectDB(MONGODB_URI);
    
    console.log('Clearing existing data...');
    await User.deleteMany({ role: { $ne: 'admin' } }); // Keep admin users
    await Job.deleteMany({});
    await Application.deleteMany({});
    
    console.log('Creating sample users...');
    
    // Create sample candidates
    const candidates = [];
    const candidateData = [
      { name: 'John Doe', email: 'john.doe@example.com', mobile: '+1234567890', resumeHeadline: 'Full Stack Developer' },
      { name: 'Jane Smith', email: 'jane.smith@example.com', mobile: '+1234567891', resumeHeadline: 'UI/UX Designer' },
      { name: 'Mike Johnson', email: 'mike.johnson@example.com', mobile: '+1234567892', resumeHeadline: 'Data Analyst' },
      { name: 'Sarah Wilson', email: 'sarah.wilson@example.com', mobile: '+1234567893', resumeHeadline: 'Product Manager' },
      { name: 'David Brown', email: 'david.brown@example.com', mobile: '+1234567894', resumeHeadline: 'DevOps Engineer' },
      { name: 'Emily Davis', email: 'emily.davis@example.com', mobile: '+1234567895', resumeHeadline: 'Marketing Specialist' },
      { name: 'Chris Miller', email: 'chris.miller@example.com', mobile: '+1234567896', resumeHeadline: 'Software Engineer' },
      { name: 'Lisa Garcia', email: 'lisa.garcia@example.com', mobile: '+1234567897', resumeHeadline: 'Business Analyst' }
    ];
    
    const passwordHash = await bcrypt.hash('password123', 10);
    
    for (const candidateInfo of candidateData) {
      const candidate = new User({
        ...candidateInfo,
        role: 'candidate',
        passwordHash,
        hasBasicInfo: true,
        isApproved: Math.random() > 0.3, // 70% approved
        isActive: true
      });
      await candidate.save();
      candidates.push(candidate);
    }
    
    // Create sample employers
    const employers = [];
    const employerData = [
      { name: 'TechCorp Inc', email: 'hr@techcorp.com', mobile: '+1234567800' },
      { name: 'Digital Solutions Ltd', email: 'jobs@digitalsolutions.com', mobile: '+1234567801' },
      { name: 'StartupHub', email: 'careers@startuphub.com', mobile: '+1234567802' },
      { name: 'Innovation Labs', email: 'hiring@innovationlabs.com', mobile: '+1234567803' },
      { name: 'Future Tech', email: 'recruit@futuretech.com', mobile: '+1234567804' },
      { name: 'Global Systems', email: 'hr@globalsystems.com', mobile: '+1234567805' }
    ];
    
    for (const employerInfo of employerData) {
      const employer = new User({
        ...employerInfo,
        role: 'employer',
        passwordHash,
        hasBasicInfo: true,
        isApproved: Math.random() > 0.2, // 80% approved
        isActive: true
      });
      await employer.save();
      employers.push(employer);
    }
    
    console.log('Creating sample jobs...');
    
    // Create sample jobs
    const jobs = [];
    const jobData = [
      { title: 'Senior Full Stack Developer', description: 'We are looking for an experienced full stack developer...', company: 'TechCorp Inc', location: 'New York, NY', salaryMin: 80000, salaryMax: 120000 },
      { title: 'UI/UX Designer', description: 'Join our design team to create amazing user experiences...', company: 'Digital Solutions Ltd', location: 'San Francisco, CA', salaryMin: 70000, salaryMax: 100000 },
      { title: 'Data Scientist', description: 'Analyze complex data sets to drive business decisions...', company: 'StartupHub', location: 'Austin, TX', salaryMin: 90000, salaryMax: 130000 },
      { title: 'Product Manager', description: 'Lead product development from conception to launch...', company: 'Innovation Labs', location: 'Seattle, WA', salaryMin: 100000, salaryMax: 140000 },
      { title: 'DevOps Engineer', description: 'Manage our cloud infrastructure and deployment pipelines...', company: 'Future Tech', location: 'Denver, CO', salaryMin: 85000, salaryMax: 115000 },
      { title: 'Marketing Manager', description: 'Drive marketing campaigns and brand awareness...', company: 'Global Systems', location: 'Chicago, IL', salaryMin: 65000, salaryMax: 95000 },
      { title: 'Software Engineer', description: 'Develop scalable software solutions...', company: 'TechCorp Inc', location: 'Boston, MA', salaryMin: 75000, salaryMax: 105000 },
      { title: 'Business Analyst', description: 'Analyze business processes and requirements...', company: 'Digital Solutions Ltd', location: 'Miami, FL', salaryMin: 60000, salaryMax: 85000 },
      { title: 'Frontend Developer', description: 'Create responsive and interactive web applications...', company: 'StartupHub', location: 'Portland, OR', salaryMin: 70000, salaryMax: 95000 },
      { title: 'Backend Developer', description: 'Build robust server-side applications and APIs...', company: 'Innovation Labs', location: 'Atlanta, GA', salaryMin: 80000, salaryMax: 110000 }
    ];
    
    for (let i = 0; i < jobData.length; i++) {
      const jobInfo = jobData[i];
      const employer = employers[i % employers.length];
      
      const job = new Job({
        ...jobInfo,
        employer: employer._id,
        tags: ['technology', 'remote-friendly', 'full-time'],
        isPublished: Math.random() > 0.1 // 90% published
      });
      await job.save();
      jobs.push(job);
    }
    
    console.log('Creating sample applications...');
    
    // Create sample applications
    const applications = [];
    const applicationCount = 50; // Create 50 random applications
    
    for (let i = 0; i < applicationCount; i++) {
      const randomJob = jobs[Math.floor(Math.random() * jobs.length)];
      const randomCandidate = candidates[Math.floor(Math.random() * candidates.length)];
      
      // Check if this candidate already applied to this job
      const existingApplication = await Application.findOne({
        job: randomJob._id,
        candidate: randomCandidate._id
      });
      
      if (!existingApplication) {
        const statuses = ['submitted', 'review', 'interview', 'offer', 'rejected'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        const application = new Application({
          job: randomJob._id,
          candidate: randomCandidate._id,
          status: randomStatus,
          coverLetter: `I am very interested in the ${randomJob.title} position at ${randomJob.company}. I believe my skills and experience make me a great fit for this role.`,
          createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000) // Random date within last 90 days
        });
        await application.save();
        applications.push(application);
      }
    }
    
    console.log('Sample data created successfully!');
    console.log(`Created ${candidates.length} candidates`);
    console.log(`Created ${employers.length} employers`);
    console.log(`Created ${jobs.length} jobs`);
    console.log(`Created ${applications.length} applications`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

// Run the seed function
seedData();