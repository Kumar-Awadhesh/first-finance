import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom"
import { LoanContext } from "../../context/loan_context";


const PersonalLoan = () => {
    const [applicantlDetails, setPersonalDetails] = useState(() => {
        const personalDetails = sessionStorage.getItem("personal_details");
        return personalDetails ? JSON.parse(personalDetails) : {
            full_name: "", date_of_birth: "", mobile_number: "", pan_number: "",
            aadhaar_number: "", marital_status: "", father_name: "", mother_name: "", address: ""
        }
    })
    const navigate = useNavigate();
    const { loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, applicantlDetailsBar, setPersonalDetailsBar,
        loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
        coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar } = useContext(LoanContext);


    const personalDetailsSubmission = (data, value) => {
        setPersonalDetails(prev => ({ ...prev, [data]: value }))
    }


    const personalLoanSubmission = () => {
        if (applicantlDetails.full_name === "" || applicantlDetails.date_of_birth === "" || applicantlDetails.mobile_number === "" ||
            applicantlDetails.pan_number === "" || applicantlDetails.aadhaar_number === "" || applicantlDetails.marital_status === "" ||
            applicantlDetails.address === "" || applicantlDetails.father_name == "" || applicantlDetails.mobile_number === ""
        ) {
            alert("All fields are mandatory to fill!");
            return;
        }
        sessionStorage.setItem("personal_details", JSON.stringify(applicantlDetails))
        setLoanDetails(prev => ({ ...prev, applicantlDetails }))
        setPersonalDetailsBar(true);
        navigate('/profession')

    }


    useEffect(() => {
        setProgressBar(true)
    }, [])



    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Personal Details</h3>
                    <p className="alert-msg">* Fill your personal details carefully, according to your government ID. <br />
                        Any mistake to your details will lead to cancellation of your loan application. <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Full Name :</h5>
                            <input type="text" placeholder="Enter full name" value={applicantlDetails.full_name} onChange={(e) => personalDetailsSubmission("full_name", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Date of Birth :</h5>
                            <input type="date" placeholder="Select your date of birth" value={applicantlDetails.date_of_birth} onChange={(e) => personalDetailsSubmission("date_of_birth", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Mobile Number :</h5>
                            <input type="text" placeholder="Enter mobile number" value={applicantlDetails.mobile_number} onChange={(e) => personalDetailsSubmission("mobile_number", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Pan Number :</h5>
                            <input type="text" placeholder="Enter pan number" value={applicantlDetails.pan_number} onChange={(e) => personalDetailsSubmission("pan_number", e.target.value.toUpperCase())} />
                        </div>
                        <div>
                            <h5>*Aadhaar Number :</h5>
                            <input type="text" placeholder="Enter aadhaar number" value={applicantlDetails.aadhaar_number} onChange={(e) => personalDetailsSubmission("aadhaar_number", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Marital Status :</h5>
                            <select className="select-options" value={applicantlDetails.marital_status} onChange={(e) => personalDetailsSubmission("marital_status", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Single">Single</option>
                                <option value="Married">Married</option>
                            </select>
                        </div>
                         <div>
                            <h5>*Father's Name :</h5>
                            <input type="text" placeholder="Enter father's name" value={applicantlDetails.mother_name} onChange={(e) => personalDetailsSubmission("full_name", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Mother's Name :</h5>
                            <input type="text" placeholder="Enter mothers's name" value={applicantlDetails.mother_name} onChange={(e) => personalDetailsSubmission("full_name", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Address :</h5>
                            <textarea placeholder="Enter your address" value={applicantlDetails.address} onChange={(e) => personalDetailsSubmission("address", e.target.value)}></textarea>
                        </div>
                    </div>

                    <div className="submit-btn-container">
                        <button onClick={personalLoanSubmission} >Save & Next</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default PersonalLoan;