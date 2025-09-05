import React, { useState, useEffect } from "react";
import authService from "../../../../../services/authService";

function SectionCanResumeHeadline() {
    const [formData, setFormData] = useState({
        headline: '',
        summary: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadResumeData();
    }, []);

    const loadResumeData = async () => {
        try {
            const userData = authService.getStoredUser();
            if (userData) {
                setFormData({
                    headline: userData.resumeHeadline || '',
                    summary: userData.profileSummary || ''
                });
            }
        } catch (error) {
            console.error('Failed to load resume data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');

        try {
            const user = authService.getStoredUser();
            if (!user) {
                setMessage('User not authenticated');
                return;
            }

            const { userService } = await import('../../../../../services/userService');
            const updateData = {
                resumeHeadline: formData.headline,
                profileSummary: formData.summary
            };

            const result = await userService.updateUser(user._id, updateData);
            if (result.success) {
                setMessage('Resume headline updated successfully!');
                // Update stored user data
                const updatedUser = { ...user, ...updateData };
                authService.setStoredUser(updatedUser);
            } else {
                setMessage(result.message || 'Failed to update resume headline');
            }
        } catch (error) {
            console.error('Resume update error:', error);
            setMessage('Error updating resume headline');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="panel-body text-center p-4">
                <div className="spinner-border" role="status">
                    <span className="sr-only">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="panel-heading wt-panel-heading p-a20">
                <h4 className="panel-tittle m-a0">Resume Headline</h4>
            </div>
            <div className="panel-body wt-panel-body p-a20">
                {message && (
                    <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
                        {message}
                    </div>
                )}

                <div className="row">
                    <div className="col-xl-12 col-lg-12 col-md-12">
                        <div className="form-group">
                            <label>Resume Headline</label>
                            <input
                                className="form-control"
                                name="headline"
                                type="text"
                                placeholder="e.g. Experienced Software Developer with 3+ years in React"
                                value={formData.headline}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    <div className="col-md-12">
                        <div className="form-group">
                            <label>Profile Summary</label>
                            <textarea
                                className="form-control"
                                name="summary"
                                rows={4}
                                placeholder="Write a brief summary about your professional background..."
                                value={formData.summary}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    <div className="col-lg-12 col-md-12">
                        <div className="text-left">
                            <button 
                                type="submit" 
                                className="site-button"
                                disabled={saving}
                            >
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}

export default SectionCanResumeHeadline;