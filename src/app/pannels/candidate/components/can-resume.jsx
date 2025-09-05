import { useEffect } from "react";
import SectionCanAccomplishments from "../sections/resume/section-can-accomplishments";
import SectionCanAttachment from "../sections/resume/section-can-attachment";
import SectionCanDesiredProfile from "../sections/resume/section-can-desired-profile";
import SectionCanEducation from "../sections/resume/section-can-education";
import SectionCanEmployment from "../sections/resume/section-can-employment";
import SectionCanITSkills from "../sections/resume/section-can-itskills";
import SectionCanKeySkills from "../sections/resume/section-can-keyskills";
import SectionCanPersonalDetail from "../sections/resume/section-can-personal";
import SectionCanProfileSummary from "../sections/resume/section-can-profile-summary";
import SectionCanProjects from "../sections/resume/section-can-projects";
import SectionCanResumeHeadline from "../sections/resume/section-can-resume-headline";
import { loadScript } from "../../../../globals/constants";

function CanMyResumePage() {
    
    useEffect(()=>{
        loadScript("js/custom.js")
    })

    return (
			<>
				<div className="twm-right-section-panel site-bg-gray">
					<div className="panel panel-default mb-3">
						<SectionCanResumeHeadline />
					</div>

					<div className="panel panel-default mb-3">
						<SectionCanProfileSummary />
					</div>

					<div className="panel panel-default mb-3">
						<SectionCanKeySkills />
					</div>
					<div className="panel panel-default mb-3">
						<SectionCanPersonalDetail />
					</div>

					<div className="panel panel-default mb-3">
						<SectionCanAttachment />
					</div>
				</div>
			</>
		);
}

export default CanMyResumePage;