import React, { useState, useEffect } from "react";
import authService from "../../../../../services/authService";
import { userService } from "../../../../../services/userService";

function SectionCanAttachment() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState('');
    const [currentResume, setCurrentResume] = useState('');

    useEffect(() => {
        loadResumeData();
    }, []);

    const loadResumeData = async () => {
        try {
            const userData = authService.getStoredUser();
            if (userData && userData.resumeUrl) {
                setCurrentResume(userData.resumeUrl);
            }
        } catch (error) {
            console.error('Failed to load resume data:', error);
        }
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check file size (3MB limit)
            if (file.size > 3 * 1024 * 1024) {
                setMessage('File size must be less than 3MB');
                return;
            }
            
            // Check file type
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.type)) {
                setMessage('Please upload PDF or Word document only');
                return;
            }
            
            setSelectedFile(file);
            setMessage('');
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            setMessage('Please select a file first');
            return;
        }

        setUploading(true);
        setMessage('');

        try {
            const user = authService.getStoredUser();
            if (!user) {
                setMessage('User not authenticated');
                return;
            }

            // Upload file to backend
            const formData = new FormData();
            formData.append('resume', selectedFile);

            const uploadResponse = await fetch('/api/files/upload-resume', {
                method: 'POST',
                body: formData
            });

            const uploadResult = await uploadResponse.json();
            
            if (uploadResult.success) {
                // Update user profile with file info
                const result = await userService.updateUser(user._id, { 
                    resumeUrl: uploadResult.data.filename,
                    resumeFileName: uploadResult.data.originalName 
                });
                
                if (result.success) {
                    setMessage('Resume uploaded successfully!');
                    setCurrentResume(uploadResult.data.originalName);
                    // Update stored user data
                    const updatedUser = { 
                        ...user, 
                        resumeUrl: uploadResult.data.filename, 
                        resumeFileName: uploadResult.data.originalName 
                    };
                    authService.setStoredUser(updatedUser);
                    setSelectedFile(null);
                } else {
                    setMessage(result.message || 'Failed to save resume info');
                }
            } else {
                setMessage(uploadResult.message || 'Failed to upload resume');
            }
        } catch (error) {
            console.error('Resume upload error:', error);
            setMessage('Error uploading resume');
        } finally {
            setUploading(false);
        }
    };

    return (
        <>
            <div className="panel-heading wt-panel-heading p-a20 panel-heading-with-btn">
                <h4 className="panel-tittle m-a0">Attach Resume</h4>
            </div>
            <div className="panel-body wt-panel-body p-a20">
                <div className="twm-panel-inner">
                    <p>Resume is the most important document recruiters look for. Recruiters generally do not look at profiles without resumes.</p>
                    
                    {message && (
                        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
                            {message}
                        </div>
                    )}

                    {currentResume && (
                        <div className="current-resume mb-3">
                            <h6>Current Resume:</h6>
                            <p className="text-muted">{currentResume}</p>
                        </div>
                    )}

                    <div className="dashboard-cover-pic">
                        <div className="file-upload-wrapper">
                            <input
                                type="file"
                                id="resume-upload"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileSelect}
                                className="form-control mb-3"
                            />
                            
                            {selectedFile && (
                                <div className="selected-file mb-3">
                                    <p><strong>Selected:</strong> {selectedFile.name}</p>
                                    <p><strong>Size:</strong> {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                            )}

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={handleUpload}
                                disabled={!selectedFile || uploading}
                            >
                                {uploading ? 'Uploading...' : 'Upload Resume'}
                            </button>
                        </div>
                        
                        <p className="mt-2 text-muted">Upload Resume File size limit is 3 MB. Supported formats: PDF, DOC, DOCX</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SectionCanAttachment;