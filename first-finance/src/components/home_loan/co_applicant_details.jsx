import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LoanContext } from "../../context/loan_context";


const CoApplicantDetails = () => {
const [coApplicant, setCoApplicant] = useState(()=> {
    const co_applicant = sessionStorage.getItem("co_applicant");
    return co_applicant ? JSON.parse(co_applicant) : {
        co_applicant_relation: "", co_applicant_name: "", co_applicant_dob: "", co_applicant_phone: "",
        co_applicant_aadhaar: "", co_applicant_pan: "", co_applicant_address: ""
    }
});
const navigate = useNavigate();
const {loanDetails, setLoanDetails} = useContext(LoanContext);


    const coApplicantSubmission = (data, value) => {
        setCoApplicant(prev=> ({...prev, [data]:value}))
    }


    const coApplicantDetailsSubmission = () => {
        sessionStorage.setItem("co_applicant", JSON.stringify(coApplicant))
        setLoanDetails(prev=> ({...prev, coApplicant}));
        navigate('/document_upload')
    }
    console.log(loanDetails)


    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Co-Applicant Details</h3>
                    <div className="front-container">
                        <div>
                            <h5>Relationship with Applicant :</h5>
                            <select className="select-options" value={coApplicant.co_applicant_relation} onChange={(e)=> coApplicantSubmission("co_applicant_relation", e.target.value)}>
                                <option value="">Select</option>
                                <option value="spouse">Spouse</option>
                                <option value="mother">Mother</option>
                                <option value="father">Father</option>
                                <option value="sibling">Sibling</option>
                                <option value="friend">Friend</option>
                            </select>
                        </div>
                        <div>
                            <h5>Full Name :</h5>
                            <input type="text" placeholder="Enter full name" value={coApplicant.co_applicant_name} onChange={(e) => coApplicantSubmission("co_applicant_name", e.target.value)} />
                        </div>
                        <div>
                            <h5>Date of Birth :</h5>
                            <input type="date" placeholder="Select your date of birth" value={coApplicant.co_applicant_dob} onChange={(e) => coApplicantSubmission("co_applicant_dob", e.target.value)} />
                        </div>
                        <div>
                            <h5>Mobile Number :</h5>
                            <input type="text" placeholder="Enter mobile number" value={coApplicant.co_applicant_phone} onChange={(e) => coApplicantSubmission("co_applicant_phone", e.target.value)} />
                        </div>
                        <div>
                            <h5>Pan Number :</h5>
                            <input type="text" placeholder="Enter pan number" value={coApplicant.co_applicant_pan} onChange={(e) => coApplicantSubmission("co_applicant_pan", e.target.value.toUpperCase())} />
                        </div>
                        <div>
                            <h5>Address :</h5>
                            <textarea name="" id="" placeholder="Enter your address" value={coApplicant.co_applicant_address} onChange={(e) => coApplicantSubmission("co_applicant_address", e.target.value)}></textarea>
                        </div>
                    </div>
                    
                    <div className="submit-btn-container"><button onClick={coApplicantDetailsSubmission} >Save & Next</button></div>
                </div>
            </main>
        </>
    )
}

export default CoApplicantDetails;