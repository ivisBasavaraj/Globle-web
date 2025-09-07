import { NavLink } from "react-router-dom";
import { publicUser } from "../../../../../globals/route-names";
import { useState, useEffect } from "react";
import { jobService } from "../../../../../services/jobService";

function SectionJobCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJobCategories();
    }, []);

    const fetchJobCategories = async () => {
        try {
            const result = await jobService.getJobs({ limit: 100 });
            if (result.success) {
                // Group jobs by category/title to create categories
                const jobsByCategory = {};
                (result.jobs || []).forEach(job => {
                    const category = job.category || job.title?.split(' ')[0] || 'General';
                    if (!jobsByCategory[category]) {
                        jobsByCategory[category] = {
                            name: category,
                            count: 0,
                            icon: getCategoryIcon(category)
                        };
                    }
                    jobsByCategory[category].count++;
                });

                // Convert to array and take top 8 categories
                const categoryArray = Object.values(jobsByCategory)
                    .sort((a, b) => b.count - a.count)
                    .slice(0, 8);
                
                setCategories(categoryArray);
            }
        } catch (error) {
            console.error('Failed to fetch job categories:', error);
        } finally {
            setLoading(false);
        }
    };

    const getCategoryIcon = (category) => {
        const iconMap = {
            'Business': 'flaticon-dashboard',
            'Project': 'flaticon-project-management',
            'Software': 'flaticon-coding',
            'Marketing': 'flaticon-megaphone',
            'Design': 'flaticon-color-palette',
            'Sales': 'flaticon-bars',
            'Finance': 'flaticon-money',
            'HR': 'flaticon-user-experience',
            'Engineering': 'flaticon-gear',
            'Data': 'flaticon-analytics'
        };
        
        for (const [key, icon] of Object.entries(iconMap)) {
            if (category.toLowerCase().includes(key.toLowerCase())) {
                return icon;
            }
        }
        return 'flaticon-dashboard'; // default icon
    };

    if (loading) {
        return (
            <div className="section-full p-t120 p-b90 site-bg-gray twm-job-categories-area2">
                <div className="section-head center wt-small-separator-outer">
                    <div className="wt-small-separator site-text-primary">
                        <div>Jobs by Categories</div>
                    </div>
                    <h2 className="wt-title">Choose Your Desire Category</h2>
                </div>
                <div className="container">
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading categories...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="section-full p-t120 p-b90 site-bg-gray twm-job-categories-area2">
                {/* title="" START*/}
                <div className="section-head center wt-small-separator-outer">
                    <div className="wt-small-separator site-text-primary">
                        <div>Jobs by Categories</div>
                    </div>
                    <h2 className="wt-title">Choose Your Desire Category</h2>
                </div>
                {/* title="" END*/}
                <div className="container">
                    <div className="twm-job-categories-section-2 m-b30">
                        <div className="job-categories-style1 m-b30">
                            {categories.length > 0 ? (
                                <div className="row">
                                    {categories.map((category, index) => (
                                        <div key={index} className="col-lg-3 col-md-6">
                                            <div className="job-categories-block-2 m-b30">
                                                <div className="twm-media">
                                                    <div className={category.icon} />
                                                </div>
                                                <div className="twm-content">
                                                    <div className="twm-jobs-available">{category.count} Jobs</div>
                                                    <NavLink to={`${publicUser.jobs.LIST}?category=${encodeURIComponent(category.name)}`}>
                                                        {category.name}
                                                    </NavLink>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-5">
                                    <i className="fas fa-th-large fa-3x text-muted mb-3"></i>
                                    <h5>No job categories available</h5>
                                    <p className="text-muted">Categories will appear here once jobs are posted.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SectionJobCategories;