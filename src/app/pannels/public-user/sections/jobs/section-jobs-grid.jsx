
import JobZImage from "../../../../common/jobz-img";
import { NavLink } from "react-router-dom";
import { publicUser } from "../../../../../globals/route-names";
import SectionPagination from "../common/section-pagination";

function SectionJobsGrid() {
    return (
			<>
				<div className="row">
					{/*Block one*/}
					<div className="col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic1.jpg" alt="#" />
							</div>

							{/* <span className="twm-job-post-duration">1 days ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-green">New</span>
							</div>

							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4>Senior Web Developer</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp;Chennai
								</div>
							</div>

							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>

					{/*Block two*/}
					<div className="col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic2.jpg" alt="#" />
							</div>

							{/* <span className="twm-job-post-duration">15 days ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-brown">Intership</span>
							</div>

							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4>Senior Rolling Stock Technician</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp; Bengaluru
								</div>
							</div>

							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>

					{/*Block three*/}
					<div className="col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic3.jpg" alt="#" />
							</div>
							{/* <span className="twm-job-post-duration">6 Month ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-purple">Fulltime</span>
							</div>

							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4 className="twm-job-title">IT Department Manager</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp;Chennai
								</div>
							</div>

							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>

					{/*Block Four*/}
					<div className="col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic4.jpg" alt="#" />
							</div>

							{/* <span className="twm-job-post-duration">2 days ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-sky">Freelancer</span>
							</div>

							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4 className="twm-job-title">Art Production Specialist</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp; Bengaluru
								</div>
							</div>
							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>

					{/*Block Five*/}
					<div className="masonry-item col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic5.jpg" alt="#" />
							</div>
							{/* <span className="twm-job-post-duration">1 days ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-golden">Temporary</span>
							</div>
							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4 className="twm-job-title">
										Recreation &amp; Fitness Worker
									</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp; Hyderabad
								</div>
							</div>
							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>

					{/*Block Six*/}
					<div className="masonry-item col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic1.jpg" alt="#" />
							</div>
							{/* <span className="twm-job-post-duration">1 days ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-green">New</span>
							</div>
							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4>Senior Web Designer , Developer</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp; Bengaluru
								</div>
							</div>
							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>

					{/*Block Seven*/}
					<div className="col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic1.jpg" alt="#" />
							</div>
							{/* <span className="twm-job-post-duration">1 days ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-green">New</span>
							</div>
							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4>Senior Web Designer , Developer</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp; Hyderabad
								</div>
							</div>
							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>

					{/*Block Eight*/}
					<div className="col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic2.jpg" alt="#" />
							</div>
							{/* <span className="twm-job-post-duration">15 days ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-brown">Intership</span>
							</div>
							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4>Senior Rolling Stock Technician</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp;Bengaluru
								</div>
							</div>
							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>

					{/*Block Nine*/}
					<div className="col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic3.jpg" alt="#" />
							</div>
							{/* <span className="twm-job-post-duration">6 Month ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-purple">Fulltime</span>
							</div>
							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4 className="twm-job-title">IT Department Manager</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp;Hyderabad
								</div>
							</div>
							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>

					{/*Block ten*/}
					<div className="col-lg-6 col-md-12 m-b30">
						<div className="twm-jobs-grid-style1">
							<div className="twm-media">
								<JobZImage src="images/jobs-company/pic4.jpg" alt="#" />
							</div>
							{/* <span className="twm-job-post-duration">2 days ago</span> */}
							<div className="twm-jobs-category green">
								<span className="twm-bg-sky">Freelancer</span>
							</div>
							<div className="twm-mid-content">
								<NavLink to={publicUser.jobs.DETAIL1} className="twm-job-title">
									<h4 className="twm-job-title">Art Production Specialist</h4>
								</NavLink>
								{/* <p className="twm-job-address">
									Join our innovative startup as a senior web designer working
									on cutting-edge projects...
								</p> */}
								<div className="twm-job-address">
									<i className="feather-map-pin" />
									&nbsp;Bengaluru
								</div>
							</div>
							<div className="twm-right-content twm-job-right-group">
								<div className="twm-salary-and-apply mb-2">
									<div className="twm-jobs-amount">
										₹ 4.25-5.5 <span>L.P.A</span>
									</div>

									{/* Vacancies as plain text */}
									<span className="vacancy-text">Vacancies: 4</span>
								</div>

								{/* Posted by + Apply Now on same line */}
								<div className="d-flex align-items-center justify-content-between">
									<h6 className="twm-job-address posted-by-company mb-0">
										Posted by Company
									</h6>

									<NavLink
										to="/job-detail/1"
										className="btn btn-sm apply-now-button"
									>
										Apply Now
									</NavLink>
								</div>
							</div>
						</div>
					</div>
				</div>
				<SectionPagination />
			</>
		);
}

export default SectionJobsGrid;