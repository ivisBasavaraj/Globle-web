import processLogin from "../../form-processing/login";
import { formType } from "../../../globals/constants";
import { useNavigate } from "react-router-dom";
import { canRoute, candidate, empRoute, employer, adminRoute, admin } from "../../../globals/route-names";
import { useState } from "react";

function SignInPopup() {

    const navigate = useNavigate();
    const [canusername, setCanUsername] = useState('');
    const [empusername, setEmpUsername] = useState('');
    const [adminusername, setAdminUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleCandidateLogin = (event) => {
        event.preventDefault();
        
        // Client-side validation
        if (!canusername.trim()) {
            setError('Email is required');
            return;
        }
        if (!password.trim()) {
            setError('Password is required');
            return;
        }
        
        loginCandidate();
    }

    const handleEmployerLogin = (event) => {
        event.preventDefault();
        
        // Client-side validation
        if (!empusername.trim()) {
            setError('Email is required');
            return;
        }
        if (!password.trim()) {
            setError('Password is required');
            return;
        }
        
        loginEmployer();
    }

    const handleAdminLogin = (event) => {
        event.preventDefault();
        
        // Client-side validation
        if (!adminusername.trim()) {
            setError('Email is required');
            return;
        }
        if (!password.trim()) {
            setError('Password is required');
            return;
        }
        
        loginAdmin();
    }

    const loginCandidate = async () => {
        setLoading(true);
        setError('');
        
        await processLogin(
            {
                type: formType.LOGIN_CANDIDATE,
                username: canusername,
                password: password
            },
            (result) => {
                setLoading(false);
                if (result.success) {
                    moveToCandidate();
                } else {
                    setError(result.message || 'Login failed');
                }
            }
        );
    }

    const loginEmployer = async () => {
        setLoading(true);
        setError('');
        
        await processLogin(
            {
                type: formType.LOGIN_EMPLOYER,
                username: empusername,
                password: password
            },
            (result) => {
                setLoading(false);
                if (result.success) {
                    moveToEmployer();
                } else {
                    setError(result.message || 'Login failed');
                }
            }
        );
    }

    const loginAdmin = async () => {
        setLoading(true);
        setError('');
        
        await processLogin(
            {
                type: formType.LOGIN_ADMIN,
                username: adminusername,
                password: password
            },
            (result) => {
                setLoading(false);
                if (result.success) {
                    moveToAdmin();
                } else {
                    setError(result.message || 'Login failed');
                }
            }
        );
    }

    const moveToCandidate = () => {
        navigate(canRoute(candidate.DASHBOARD));
    }

    const moveToEmployer = () => {
        navigate(empRoute(employer.DASHBOARD));
    }

    const moveToAdmin = () => {
        navigate(adminRoute(admin.DASHBOARD));
    }

    return (
			<>
				<div
					className="modal fade twm-sign-up"
					id="sign_up_popup2"
					aria-hidden="true"
					aria-labelledby="sign_up_popupLabel2"
					tabIndex={-1}
				>
					<div className="modal-dialog modal-dialog-centered">
						<div className="modal-content">
							{/* <form> */}
							<div className="modal-header">
								<h2 className="modal-title" id="sign_up_popupLabel2">
									Login
								</h2>
								<p>Login and get access to all the features of TaleGlobal</p>
								<button
									type="button"
									className="btn-close"
									data-bs-dismiss="modal"
									aria-label="Close"
								/>
							</div>

							<div className="modal-body">
								<div className="twm-tabs-style-2">
									<ul className="nav nav-tabs" id="myTab2" role="tablist">
										{/*Login Candidate*/}
										<li className="nav-item">
											<button
												className="nav-link active"
												data-bs-toggle="tab"
												data-bs-target="#login-candidate"
												type="button"
											>
												<i className="fas fa-user-tie" />
												Candidate
											</button>
										</li>

										{/*Login Employer*/}
										<li className="nav-item">
											<button
												className="nav-link"
												data-bs-toggle="tab"
												data-bs-target="#login-Employer"
												type="button"
											>
												<i className="fas fa-building" />
												Employer
											</button>
										</li>

										{/*Login Admin*/}
										<li className="nav-item">
											<button
												className="nav-link"
												data-bs-toggle="tab"
												data-bs-target="#login-Admin"
												type="button"
											>
												<i className="fas fa-user-shield" />
												Admin
											</button>
										</li>

										{/*Login Placement Officer*/}
										{/* <li className="nav-item">
											<button
												className="nav-link"
												data-bs-toggle="tab"
												data-bs-target="#login-Employer"
												type="button"
											>
												<i className="fas fa-building" />
												Placement Officer
											</button>
										</li> */}
									</ul>

									<div className="tab-content" id="myTab2Content">
										{/*Login Candidate Content*/}
										<form
											onSubmit={handleCandidateLogin}
											noValidate
											className="tab-pane fade show active"
											id="login-candidate"
										>
											{error && (
												<div className="alert alert-danger" role="alert">
													{error}
												</div>
											)}
											<div className="row">
												<div className="col-lg-12">
													<div className="form-group mb-3">
														<input
															name="username"
															type="email"
															required
															className="form-control"
															placeholder="Email*"
															value={canusername}
															onChange={(event) => {
																setCanUsername(event.target.value);
															}}
														/>
													</div>
												</div>

												<div className="col-lg-12">
													<div className="form-group mb-3">
														<input
															name="password"
															type="password"
															className="form-control"
															required
															placeholder="Password*"
															value={password}
															onChange={(event) => {
																setPassword(event.target.value);
															}}
														/>
													</div>
												</div>

												<div className="col-lg-12">
													<div className="form-group mb-3">
														<div className=" form-check">
															<input
																type="checkbox"
																className="form-check-input"
																id="Password3"
															/>
															<label
																className="form-check-label rem-forgot"
																htmlFor="Password3"
															>
																<a href="#">Forgot Password</a>
															</label>
														</div>
													</div>
												</div>

												<div className="col-md-12">
													<button
														type="submit"
														className="site-button"
														disabled={loading}
													>
														{loading ? 'Logging in...' : 'Log in'}
													</button>

													<div className="mt-3 mb-3">
														Don't have an account ?
														<button
															className="twm-backto-login"
															data-bs-target="#sign_up_popup"
															data-bs-toggle="modal"
															data-bs-dismiss="modal"
														>
															Sign Up
														</button>
													</div>
												</div>
											</div>
										</form>

										{/*Login Employer Content*/}
										<form
											onSubmit={handleEmployerLogin}
											noValidate
											className="tab-pane fade"
											id="login-Employer"
										>
											{error && (
												<div className="alert alert-danger" role="alert">
													{error}
												</div>
											)}
											<div className="row">
												<div className="col-lg-12">
													<div className="form-group mb-3">
														<input
															name="username"
															type="email"
															required
															className="form-control"
															placeholder="Email*"
															value={empusername}
															onChange={(event) => {
																setEmpUsername(event.target.value);
															}}
														/>
													</div>
												</div>

												<div className="col-lg-12">
													<div className="form-group mb-3">
														<input
															name="password"
															type="password"
															className="form-control"
															required
															placeholder="Password*"
															value={password}
															onChange={(event) => {
																setPassword(event.target.value);
															}}
														/>
													</div>
												</div>

												<div className="col-lg-12">
													<div className="form-group mb-3">
														<div className=" form-check">
															<input
																type="checkbox"
																className="form-check-input"
																id="Password4"
															/>
															<label
																className="form-check-label rem-forgot"
																htmlFor="Password4"
															>
																<a href="/forgot-password">Forgot Password</a>
															</label>
														</div>
													</div>
												</div>

												<div className="col-md-12">
													<button
														type="submit"
														className="site-button"
														disabled={loading}
													>
														{loading ? 'Logging in...' : 'Log in'}
													</button>

													<div className="mt-3 mb-3">
														Don't have an account ?
														<button
															className="twm-backto-login"
															data-bs-target="#sign_up_popup"
															data-bs-toggle="modal"
															data-bs-dismiss="modal"
														>
															Sign Up
														</button>
													</div>
												</div>
											</div>
										</form>

										{/*Login Admin Content*/}
										<form
											onSubmit={handleAdminLogin}
											noValidate
											className="tab-pane fade"
											id="login-Admin"
										>
											{error && (
												<div className="alert alert-danger" role="alert">
													{error}
												</div>
											)}
											<div className="row">
												<div className="col-lg-12">
													<div className="form-group mb-3">
														<input
															name="username"
															type="email"
															className="form-control"
															placeholder="Email*"
															value={adminusername}
															onChange={(event) => {
																setAdminUsername(event.target.value);
															}}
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
															value={password}
															onChange={(event) => {
																setPassword(event.target.value);
															}}
														/>
													</div>
												</div>

												<div className="col-lg-12">
													<div className="form-group mb-3">
														<div className=" form-check">
															<input
																type="checkbox"
																className="form-check-input"
																id="Password5"
															/>
															<label
																className="form-check-label rem-forgot"
																htmlFor="Password5"
															>
																<a href="/forgot-password">Forgot Password</a>
															</label>
														</div>
													</div>
												</div>

												<div className="col-md-12">
													<button
														type="submit"
														className="site-button"
														disabled={loading}
													>
														{loading ? 'Logging in...' : 'Log in'}
													</button>
												</div>
											</div>
										</form>
									</div>
								</div>
							</div>
							{/* </form> */}
						</div>
					</div>
				</div>
			</>
		);
}

export default SignInPopup;