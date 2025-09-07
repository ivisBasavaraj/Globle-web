import { useEffect, useState } from "react";
import JobZImage from "../../../common/jobz-img";
import { loadScript } from "../../../../globals/constants";

import { useAuth } from "../../../../hooks/useAuth";
import { userService } from "../../../../services/userService";
import { uploadService } from "../../../../services/uploadService";
import { validateImageSize } from "../../../../utils/imageUtils";

function EmpCompanyProfilePage() {
    const { user } = useAuth();
    const [profile, setProfile] = useState({
        companyName: '',
        phone: '',
        email: '',
        website: '',
        establishedYear: '',
        teamSize: '',
        description: '',
        legalEntityCode: '',
        corporateAddress: '',
        branchLocations: '',
        officialEmail: '',
        officialMobile: '',
        companyType: '',
        cin: '',
        gst: '',
        industrySector: '',
        pan: '',
        contactPersonName: '',
        designation: '',
        contactEmail: '',
        contactMobile: '',
        alternateContact: ''
    });
    const [loading, setLoading] = useState(true);
    const [profileImage, setProfileImage] = useState(null);
    const [bannerImage, setBannerImage] = useState(null);
    const [profileImageFile, setProfileImageFile] = useState(null);
    const [bannerImageFile, setBannerImageFile] = useState(null);

    useEffect(() => {
        loadScript("js/custom.js");
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        if (user?.id) {
            const result = await userService.getUser(user.id);
            if (result.success && result.user) {
                const userData = result.user;
                setProfile({
                    companyName: userData.meta?.companyName || '',
                    phone: userData.mobile || '',
                    email: userData.email || '',
                    website: userData.meta?.website || '',
                    establishedYear: userData.meta?.establishedYear || '',
                    teamSize: userData.meta?.teamSize || '',
                    description: userData.meta?.description || '',
                    legalEntityCode: userData.meta?.legalEntityCode || '',
                    corporateAddress: userData.meta?.corporateAddress || '',
                    branchLocations: userData.meta?.branchLocations || '',
                    officialEmail: userData.meta?.officialEmail || '',
                    officialMobile: userData.meta?.officialMobile || '',
                    companyType: userData.meta?.companyType || '',
                    cin: userData.meta?.cin || '',
                    gst: userData.meta?.gst || '',
                    industrySector: userData.meta?.industrySector || '',
                    pan: userData.meta?.pan || '',
                    contactPersonName: userData.meta?.contactPersonName || '',
                    designation: userData.meta?.designation || '',
                    contactEmail: userData.meta?.contactEmail || '',
                    contactMobile: userData.meta?.contactMobile || '',
                    alternateContact: userData.meta?.alternateContact || ''
                });
                
                // Set existing images
                if (userData.meta?.profileImage) {
                    setProfileImage(`http://localhost:5000${userData.meta.profileImage}`);
                }
                if (userData.meta?.bannerImage) {
                    setBannerImage(`http://localhost:5000${userData.meta.bannerImage}`);
                }
            }
        }
        setLoading(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setProfile(prev => ({ ...prev, [name]: value }));
    };

    const handleProfileImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!validateImageSize(file)) {
                alert('Image size must be less than 2MB');
                return;
            }
            setProfileImageFile(file);
            const reader = new FileReader();
            reader.onload = (e) => setProfileImage(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleBannerImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!validateImageSize(file)) {
                alert('Image size must be less than 2MB');
                return;
            }
            setBannerImageFile(file);
            const reader = new FileReader();
            reader.onload = (e) => setBannerImage(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            let profileImageUrl = null;
            let bannerImageUrl = null;

            // Upload profile image if selected
            if (profileImageFile) {
                const profileUpload = await uploadService.uploadImage(profileImageFile, 'profile');
                if (profileUpload.success) {
                    profileImageUrl = profileUpload.data.url;
                } else {
                    alert('Failed to upload profile image: ' + profileUpload.message);
                    setLoading(false);
                    return;
                }
            }

            // Upload banner image if selected
            if (bannerImageFile) {
                const bannerUpload = await uploadService.uploadImage(bannerImageFile, 'banner');
                if (bannerUpload.success) {
                    bannerImageUrl = bannerUpload.data.url;
                } else {
                    alert('Failed to upload banner image: ' + bannerUpload.message);
                    setLoading(false);
                    return;
                }
            }

            const updateData = {
                mobile: profile.phone,
                hasBasicInfo: true,
                meta: {
                    ...profile,
                    companyName: profile.companyName,
                    ...(profileImageUrl && { profileImage: profileImageUrl }),
                    ...(bannerImageUrl && { bannerImage: bannerImageUrl })
                }
            };

            const result = await userService.updateUser(user.id, updateData);
            
            if (result.success) {
                alert('Profile updated successfully! Please wait for admin approval to post jobs.');
                // Reset file inputs
                setProfileImageFile(null);
                setBannerImageFile(null);
            } else {
                alert('Failed to update profile: ' + result.message);
            }
        } catch (error) {
            alert('Error updating profile: ' + error.message);
        }
        
        setLoading(false);
    };



    if (loading) {
        return <div className="text-center p-5">Loading...</div>;
    }

    return (
			<>
				<div className="wt-admin-right-page-header clearfix">
					<h2>Company Details</h2>
				</div>

				{/*Logo and Cover image*/}
				<div className="panel panel-default">
					<div className="panel-heading wt-panel-heading p-a20">
						<h4 className="panel-tittle m-a0">Logo and Cover image</h4>
					</div>
					
					<div className="panel-body wt-panel-body p-a20 p-b0 m-b30 ">
						<div className="row">
							<div className="col-lg-12 col-md-12">
								<div className="form-group">
									<div className="dashboard-profile-pic">
										<div className="dashboard-profile-photo">
											<img src={profileImage || "/assets/images/jobs-company/pic1.jpg"} alt="Company Logo" style={{width: '100px', height: '100px', objectFit: 'cover'}} />
											<div className="upload-btn-wrapper">
												<div id="upload-image-grid" />
												<button 
													type="button"
													className="site-button button-sm"
													onClick={() => document.getElementById('file-uploader').click()}
												>
													Upload Photo
												</button>

												<input
													type="file"
													name="profileImage"
													id="file-uploader"
													accept=".jpg,.jpeg,.png"
													onChange={handleProfileImageChange}
													style={{display: 'none'}}
												/>
											</div>
										</div>

										<p>
											<b>Company Logo :- </b> Max file size is 1MB, Minimum
											dimension: 136 x 136 And Suitable files are .jpg &amp;
											.png
										</p>
									</div>
								</div>
							</div>

							<div className="col-lg-12 col-md-12">
								<div className="dashboard-cover-pic">
									<div className="form-group">
										<label>Background Banner Image</label>
										<input
											type="file"
											name="bannerImage"
											className="form-control"
											accept=".jpg,.jpeg,.png"
											onChange={handleBannerImageChange}
										/>
									</div>

									<p>
										<b>Background Banner Image :- </b> Max file size is 1MB,
										Minimum dimension: 770 x 310 And Suitable files are .jpg
										&amp; .png
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/*Basic Information*/}
				<div className="panel panel-default">
					<div className="panel-heading wt-panel-heading p-a20">
						<h4 className="panel-tittle m-a0">Basic Informations</h4>
					</div>

					<div className="panel-body wt-panel-body p-a20 m-b30 ">
						<form onSubmit={handleSubmit}>
							<div className="row">
								<div className="col-xl-4 col-lg-12 col-md-12">
									<div className="form-group">
										<label>Employer Category</label>
										<div className="ls-inputicon-box">
											<select className="form-control" name="employerCategory" value={profile.employerCategory} onChange={handleInputChange}>
												<option value="">Select Category</option>
												<option value="company">Company</option>
												<option value="consultancy">Consultancy</option>
											</select>
										</div>
									</div>
								</div>

								<div className="col-xl-4 col-lg-12 col-md-12">
									<div className="form-group">
										<label>Company Name</label>
										<div className="ls-inputicon-box">
											<input
												className="form-control"
												name="companyName"
												type="text"
												value={profile.companyName}
												onChange={handleInputChange}
												placeholder="Enter company name"
											/>
										</div>
									</div>
								</div>

								<div className="col-xl-4 col-lg-12 col-md-12">
									<div className="form-group">
										<label>Phone</label>
										<div className="ls-inputicon-box">
											<input
												className="form-control"
												name="phone"
												type="text"
												value={profile.phone}
												onChange={handleInputChange}
												placeholder="(+91) 9087654321"
											/>
										</div>
									</div>
								</div>

								<div className="col-xl-4 col-lg-12 col-md-12">
									<div className="form-group">
										<label>Email Address</label>
										<div className="ls-inputicon-box">
											<input
												className="form-control"
												name="email"
												type="email"
												value={profile.email}
												onChange={handleInputChange}
												placeholder="company@example.com"
											/>
										</div>
									</div>
								</div>

								<div className="col-xl-4 col-lg-12 col-md-12">
									<div className="form-group">
										<label>Website</label>
										<div className="ls-inputicon-box">
											<input
												className="form-control"
												name="website"
												type="text"
												value={profile.website}
												onChange={handleInputChange}
												placeholder="https://..."
											/>
										</div>
									</div>
								</div>

								<div className="col-xl-4 col-lg-12 col-md-12">
									<div className="form-group">
										<label>Est. Since</label>
										<div className="ls-inputicon-box">
											<input
												className="form-control"
												name="establishedYear"
												type="text"
												value={profile.establishedYear}
												onChange={handleInputChange}
												placeholder="Since..."
											/>
										</div>
									</div>
								</div>

								<div className="col-xl-4 col-lg-12 col-md-12">
									<div className="form-group city-outer-bx has-feedback">
										<label>Team Size</label>
										<div className="ls-inputicon-box">
											<select
												className="form-control"
												name="teamSize"
												value={profile.teamSize}
												onChange={handleInputChange}
											>
												<option value="">Select Team Size</option>
												<option value="5-10">5-10</option>
												<option value="10+">10+</option>
												<option value="20+">20+</option>
												<option value="50+">50+</option>
											</select>
										</div>
									</div>
								</div>

								<div className="col-md-12">
									<div className="form-group">
										<label>Description</label>
										<textarea
											className="form-control"
											name="description"
											rows={3}
											value={profile.description}
											onChange={handleInputChange}
											placeholder="Greetings! We are Galaxy Software Development Company."
										/>
									</div>
								</div>
							</div>

							<div className="text-left">
								<button type="submit" className="site-button" disabled={loading}>
									{loading ? 'Saving...' : 'Update Profile'}
								</button>
							</div>
						</form>
					</div>
				</div>
			</>
		);
}

export default EmpCompanyProfilePage;