import React, { useState, useEffect } from "react";
import authService from "../../../../../services/authService";
import { userService } from "../../../../../services/userService";

function SectionCandicateBasicInfo() {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '',
		profilePicture: null
	});
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [message, setMessage] = useState('');

	useEffect(() => {
		loadUserData();
	}, []);

	const loadUserData = async () => {
		try {
			const userData = authService.getStoredUser();
			if (userData) {
				setFormData({
					name: userData.name || '',
					email: userData.email || '',
					phone: userData.phone || '',
					profilePicture: null
				});
			}
		} catch (error) {
			console.error('Failed to load user data:', error);
		} finally {
			setLoading(false);
		}
	};

	const handleInputChange = (e) => {
		const { name, value, files } = e.target;
		if (name === 'profilePicture') {
			setFormData(prev => ({ ...prev, [name]: files[0] }));
		} else {
			setFormData(prev => ({ ...prev, [name]: value }));
		}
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

			const updateData = {
				name: formData.name,
				phone: formData.phone
			};

			const result = await userService.updateUser(user._id, updateData);
			if (result.success) {
				setMessage('Profile updated successfully!');
				// Update stored user data
				const updatedUser = { ...user, ...updateData };
				authService.setStoredUser(updatedUser);
			} else {
				console.error('Update failed:', result);
				setMessage(result.message || 'Failed to update profile');
			}
		} catch (error) {
			console.error('Profile update error:', error);
			setMessage('Error updating profile: ' + error.message);
		} finally {
			setSaving(false);
		}
	};

	if (loading) {
		return (
			<div className="panel panel-default">
				<div className="panel-body text-center p-4">
					<div className="spinner-border" role="status">
						<span className="sr-only">Loading...</span>
					</div>
				</div>
			</div>
		);
	}

	return (
		<form onSubmit={handleSubmit}>
			<div className="panel panel-default">
				<div className="panel-heading wt-panel-heading p-a20">
					<h4 className="panel-tittle m-a0">Basic Information</h4>
				</div>
				<div className="panel-body wt-panel-body p-a20 m-b30">
					{message && (
						<div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
							{message}
						</div>
					)}

					<div className="row">
						<div className="col-md-6">
							<div className="form-group">
								<label>Profile Picture</label>
								<input 
									className="form-control" 
									type="file" 
									name="profilePicture"
									accept="image/*"
									onChange={handleInputChange}
								/>
							</div>
						</div>

						<div className="col-md-6">
							<div className="form-group">
								<label>Full Name (As per records)</label>
								<input
									className="form-control"
									type="text"
									name="name"
									placeholder="Enter full name"
									value={formData.name}
									onChange={handleInputChange}
									required
								/>
							</div>
						</div>

						<div className="col-md-6">
							<div className="form-group">
								<label>Mobile Number</label>
								<input
									className="form-control"
									type="text"
									name="phone"
									placeholder="Enter mobile number"
									value={formData.phone}
									onChange={handleInputChange}
								/>
							</div>
						</div>

						<div className="col-md-6">
							<div className="form-group">
								<label>Email ID</label>
								<input
									className="form-control"
									type="email"
									name="email"
									placeholder="Enter email"
									value={formData.email}
									disabled
									title="Email cannot be changed"
								/>
								<small className="text-muted">Email cannot be changed</small>
							</div>
						</div>
					</div>

					<hr />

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
	);
}

export default SectionCandicateBasicInfo;