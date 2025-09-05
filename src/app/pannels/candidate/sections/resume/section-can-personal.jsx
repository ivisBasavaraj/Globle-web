import React, { useState, useEffect } from "react";
import authService from "../../../../../services/authService";
import { userService } from "../../../../../services/userService";

function SectionCanPersonalDetail() {
    const [formData, setFormData] = useState({
        dateOfBirth: '',
        gender: '',
        fatherHusbandName: '',
        motherName: '',
        residentialAddress: '',
        permanentAddress: '',
        correspondenceAddress: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadPersonalData();
    }, []);

    const loadPersonalData = async () => {
        try {
            const userData = authService.getStoredUser();
            if (userData) {
                setFormData({
                    dateOfBirth: userData.dateOfBirth || '',
                    gender: userData.gender || '',
                    fatherHusbandName: userData.fatherHusbandName || '',
                    motherName: userData.motherName || '',
                    residentialAddress: userData.residentialAddress || '',
                    permanentAddress: userData.permanentAddress || '',
                    correspondenceAddress: userData.correspondenceAddress || ''
                });
            }
        } catch (error) {
            console.error('Failed to load personal data:', error);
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

            const result = await userService.updateUser(user._id, formData);
            if (result.success) {
                setMessage('Personal details updated successfully!');
                // Update stored user data
                const updatedUser = { ...user, ...formData };
                authService.setStoredUser(updatedUser);
            } else {
                setMessage(result.message || 'Failed to update personal details');
            }
        } catch (error) {
            console.error('Personal details update error:', error);
            setMessage('Error updating personal details');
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
        <>
            <div className="panel-heading wt-panel-heading p-a20 panel-heading-with-btn">
                <h4 className="panel-tittle m-a0">Personal Details</h4>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="panel panel-default">
                    <div className="panel-body wt-panel-body p-a20 m-b30">
                        {message && (
                            <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
                                {message}
                            </div>
                        )}

                        <div className="row">
                            <div className="col-md-6">
                                <label>Date of Birth</label>
                                <input
                                    className="form-control"
                                    type="date"
                                    name="dateOfBirth"
                                    value={formData.dateOfBirth}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="col-md-6">
                                <label>Gender</label>
                                <select 
                                    className="form-control" 
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleInputChange}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label>Father's / Husband's Name</label>
                                <input
                                    className="form-control"
                                    type="text"
                                    name="fatherHusbandName"
                                    placeholder="Enter name"
                                    value={formData.fatherHusbandName}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="col-md-6">
                                <label>Mother's Name</label>
                                <input
                                    className="form-control"
                                    type="text"
                                    name="motherName"
                                    placeholder="Enter name"
                                    value={formData.motherName}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="col-md-12">
                                <label>Residential Address</label>
                                <textarea
                                    className="form-control"
                                    rows={2}
                                    name="residentialAddress"
                                    placeholder="Enter address"
                                    value={formData.residentialAddress}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="col-md-12">
                                <label>Permanent Address</label>
                                <textarea
                                    className="form-control"
                                    rows={2}
                                    name="permanentAddress"
                                    placeholder="Enter address"
                                    value={formData.permanentAddress}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="col-md-12">
                                <label>Correspondence Address</label>
                                <textarea
                                    className="form-control"
                                    rows={2}
                                    name="correspondenceAddress"
                                    placeholder="Enter address"
                                    value={formData.correspondenceAddress}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>

                        <div className="text-left mt-4">
                            <button 
                                type="submit" 
                                className="btn btn-primary"
                                disabled={saving}
                            >
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
}

export default SectionCanPersonalDetail;