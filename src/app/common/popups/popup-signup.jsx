import { useState } from "react";
import authService from "../../../services/authService";

function SignUpPopup() {
	const [formData, setFormData] = useState({
		username: '',
		email: '',
		mobile: '',
		password: '',
		confirmPassword: '',
		agree: false
	});
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);

	const handleInputChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData(prev => ({
			...prev,
			[name]: type === 'checkbox' ? checked : value
		}));
		setError(''); // Clear error when user types
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError('');

		// Client-side validation
		if (!formData.username.trim()) {
			setError('Name is required');
			return;
		}
		if (!formData.email.trim()) {
			setError('Email is required');
			return;
		}
		if (!formData.mobile.trim()) {
			setError('Mobile number is required');
			return;
		}
		if (!formData.password.trim()) {
			setError('Password is required');
			return;
		}
		if (formData.password.length < 6) {
			setError('Password must be at least 6 characters');
			return;
		}
		if (formData.password !== formData.confirmPassword) {
			setError('Passwords do not match');
			return;
		}
		if (!formData.agree) {
			setError('Please agree to terms and conditions');
			return;
		}

		// Handle candidate form submission
		setLoading(true);
		try {
			const result = await authService.register(
				formData.username,
				formData.email,
				formData.password,
				'candidate',
				formData.mobile
			);
			if (result.success) {
				// Close modal and redirect
				window.location.reload();
			} else {
				setError(result.message);
			}
		} catch (error) {
			setError('Registration failed. Please try again.');
		} finally {
			setLoading(false);
		}
	};

	const handleEmployerSignup = async () => {
		setError('');

		// Client-side validation for employer
		if (!formData.username.trim()) {
			setError('Name is required');
			return;
		}
		if (!formData.email.trim()) {
			setError('Email is required');
			return;
		}
		if (!formData.mobile.trim()) {
			setError('Mobile number is required');
			return;
		}
		if (!formData.password.trim()) {
			setError('Password is required');
			return;
		}
		if (formData.password.length < 6) {
			setError('Password must be at least 6 characters');
			return;
		}
		if (formData.password !== formData.confirmPassword) {
			setError('Passwords do not match');
			return;
		}
		if (!formData.agree) {
			setError('Please agree to terms and conditions');
			return;
		}

		// Handle employer form submission
		setLoading(true);
		try {
			const result = await authService.register(
				formData.username,
				formData.email,
				formData.password,
				'employer',
				formData.mobile
			);
			if (result.success) {
				// Close modal and redirect
				window.location.reload();
			} else {
				setError(result.message);
			}
		} catch (error) {
			setError('Registration failed. Please try again.');
		} finally {
			setLoading(false);
		}
	};

    return (
			<>
				<div
					className="modal fade twm-sign-up"
					id="sign_up_popup"
					aria-hidden="true"
					aria-labelledby="sign_up_popupLabel"
					tabIndex={-1}
				>
					<div className="modal-dialog modal-dialog-centered">
						<div className="modal-content">
							<form onSubmit={(e) => e.preventDefault()} noValidate>
								<div className="modal-header">
									<h2 className="modal-title" id="sign_up_popupLabel">
										Sign Up
									</h2>
									<p>
										Sign Up and get access to all the features of TaleGlobal
									</p>
									<button
										type="button"
										className="btn-close"
										data-bs-dismiss="modal"
										aria-label="Close"
									/>
								</div>

								<div className="modal-body">
									{error && (
										<div className="alert alert-danger" role="alert">
											{error}
										</div>
									)}
									<div className="twm-tabs-style-2">
										<ul className="nav nav-tabs" id="myTab" role="tablist">
											{/*Signup Candidate*/}
											<li className="nav-item" role="presentation">
												<button
													className="nav-link active"
													data-bs-toggle="tab"
													data-bs-target="#sign-candidate"
													type="button"
												>
													<i className="fas fa-user-tie" />
													Candidate
												</button>
											</li>

											{/*Signup Employer*/}
											<li className="nav-item" role="presentation">
												<button
													className="nav-link"
													data-bs-toggle="tab"
													data-bs-target="#sign-Employer"
													type="button"
												>
													<i className="fas fa-building" />
													Employer
												</button>
											</li>
										</ul>

										<div className="tab-content" id="myTabContent">
											{/*Signup Candidate Content*/}
											<div
												className="tab-pane fade show active"
												id="sign-candidate"
											>
												<div className="row">
													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="username"
																type="text"
																className="form-control"
																placeholder="Name*"
																value={formData.username}
																onChange={handleInputChange}
															/>
														</div>
													</div>
													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="email"
																type="email"
																className="form-control"
																placeholder="Email*"
																value={formData.email}
																onChange={handleInputChange}
															/>
														</div>
													</div>

													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="mobile"
																type="tel"
																className="form-control"
																placeholder="Mobile No.*"
																value={formData.mobile}
																onChange={handleInputChange}
															/>
														</div>
													</div>

													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="password"
																type="password"
																className="form-control"
																placeholder="Password*"
																value={formData.password}
																onChange={handleInputChange}
															/>
														</div>
													</div>

													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="confirmPassword"
																type="password"
																className="form-control"
																placeholder="Confirm Password*"
																value={formData.confirmPassword}
																onChange={handleInputChange}
															/>
														</div>
													</div>
													
													<div className="col-lg-12">
														<div className="form-group mb-3">
															<div className=" form-check">
																<input
																	name="agree"
																	type="checkbox"
																	className="form-check-input"
																	id="agree1"
																	checked={formData.agree}
																	onChange={handleInputChange}
																/>
																<label
																	className="form-check-label"
																	htmlFor="agree1"
																>
																	I agree to the{" "}
																	<a href="#">Terms and conditions</a>
																</label>
																<p>
																	Already registered?
																	<button
																		className="twm-backto-login"
																		data-bs-target="#sign_up_popup2"
																		data-bs-toggle="modal"
																		data-bs-dismiss="modal"
																	>
																		Sign in
																	</button>
																</p>
															</div>
														</div>
													</div>
													<div className="col-md-12">
														<button type="button" onClick={handleSubmit} className="site-button" disabled={loading}>
															{loading ? 'Signing up...' : 'Sign Up'}
														</button>
													</div>
												</div>
											</div>

											{/*Signup Employer Content*/}
											<div className="tab-pane fade" id="sign-Employer">
												<div className="row">
													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="username"
																type="text"
																className="form-control"
																placeholder="Name*"
																value={formData.username}
																onChange={handleInputChange}
															/>
														</div>
													</div>
													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="email"
																type="email"
																className="form-control"
																placeholder="Email*"
																value={formData.email}
																onChange={handleInputChange}
															/>
														</div>
													</div>

													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="mobile"
																type="tel"
																className="form-control"
																placeholder="Mobile No.*"
																value={formData.mobile}
																onChange={handleInputChange}
															/>
														</div>
													</div>

													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="password"
																type="password"
																className="form-control"
																placeholder="Password*"
																value={formData.password}
																onChange={handleInputChange}
															/>
														</div>
													</div>

													<div className="col-lg-12">
														<div className="form-group mb-3">
															<input
																name="confirmPassword"
																type="password"
																className="form-control"
																placeholder="Confirm Password*"
																value={formData.confirmPassword}
																onChange={handleInputChange}
															/>
														</div>
													</div>

													<div className="col-lg-12">
														<div className="form-group mb-3">
															<div className=" form-check">
																<input
																	name="agree"
																	type="checkbox"
																	className="form-check-input"
																	id="agree2"
																	checked={formData.agree}
																	onChange={handleInputChange}
																/>
																<label
																	className="form-check-label"
																	htmlFor="agree2"
																>
																	I agree to the{" "}
																	<a href="#">Terms and conditions</a>
																</label>
																<p>
																	Already registered?
																	<button
																		className="twm-backto-login"
																		data-bs-target="#sign_up_popup2"
																		data-bs-toggle="modal"
																		data-bs-dismiss="modal"
																	>
																		Sign in
																	</button>
																</p>
															</div>
														</div>
													</div>

													<div className="col-md-12">
														<button type="button" onClick={handleEmployerSignup} className="site-button" disabled={loading}>
															{loading ? 'Signing up...' : 'Sign Up'}
														</button>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</form>
						</div>
					</div>
				</div>
			</>
		);
}

export default SignUpPopup;