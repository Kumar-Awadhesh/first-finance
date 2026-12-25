import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom"
import { LoanContext } from "../../context/loan_context";


const ApplicantPersonalDetails = () => {
    const [personalDetails, setPersonalDetails] = useState(() => {
        const personalDetails = sessionStorage.getItem("personal_details");
        return personalDetails ? JSON.parse(personalDetails) : {
            full_name: "", date_of_birth: "", mobile_number: "", pan_number: "",
            aadhaar_number: "", marital_status: "", father_name: "", mother_name: "", address: "",
            state: "", district: "", pincode: ""
        }
    })
    const navigate = useNavigate();
    const { loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
        loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
        coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar, personalLoanStatusBars,
        setPersonalLoanStatusBars, businessLoanStatusbars, setBusinessLoanStatusbars, homeLoanStatusBars, setHomeLoanStatusBars
    } = useContext(LoanContext);


    const personalDetailsSubmission = (data, value) => {
        setPersonalDetails(prev => ({ ...prev, [data]: value }))
    }


    const personalLoanSubmission = () => {
        if (personalDetails.full_name === "" || personalDetails.date_of_birth === "" || personalDetails.mobile_number === "" ||
            personalDetails.pan_number === "" || personalDetails.aadhaar_number === "" || personalDetails.marital_status === "" ||
            personalDetails.address === "" || personalDetails.father_name == "" || personalDetails.mother_name === "" || 
            personalDetails.mobile_number === "" || personalDetails.state === "", personalDetails.district === "", personalDetails.pincode === ""
        ) {
            alert("Fields mark with (*) are mandatory to fill!");
            return;
        }
        sessionStorage.setItem("personal_details", JSON.stringify(personalDetails))
        setLoanDetails(prev => ({ ...prev, personalDetails }))
        setPersonalDetailsBar(true);
        navigate('/profession')

    }


    useEffect(() => {
        setProgressBar(true);
        setPersonalLoanStatusBars(true);
        setBusinessLoanStatusbars(false);
        setHomeLoanStatusBars(false);
    }, [])



    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Applicant Personal Details</h3>
                    <p className="alert-msg">* Fill your personal details carefully, according to your government ID. <br />
                        Any mistake to your details will lead to cancellation of your loan application. <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Full Name :</h5>
                            <input type="text" placeholder="Enter full name" value={personalDetails.full_name} onChange={(e) => personalDetailsSubmission("full_name", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Date of Birth :</h5>
                            <input type="date" placeholder="Select your date of birth" value={personalDetails.date_of_birth} onChange={(e) => personalDetailsSubmission("date_of_birth", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Mobile Number :</h5>
                            <input 
                            type="text"
                            inputMode="numeric"
                            pattern="[6-9][0-9]{10}"
                            minLength={10}
                            maxLength={10} 
                            placeholder="Enter mobile number" 
                            value={personalDetails.mobile_number} onChange={(e) => personalDetailsSubmission("mobile_number", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Pan Number :</h5>
                            <input 
                            type="text" 
                            inputMode="numeric"
                            pattern="/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/"
                            placeholder="Enter pan number" 
                            value={personalDetails.pan_number} onChange={(e) => personalDetailsSubmission("pan_number", e.target.value.toUpperCase())} />
                        </div>
                        <div>
                            <h5>*Aadhaar Number :</h5>
                            <input 
                            type="text" 
                            inputMode="numeric"
                            pattern="[0-9]{12}"
                            minLength={12}
                            maxLength={12}
                            placeholder="Enter aadhaar number" 
                            value={personalDetails.aadhaar_number} onChange={(e) => personalDetailsSubmission("aadhaar_number", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Marital Status :</h5>
                            <select className="select-options" value={personalDetails.marital_status} onChange={(e) => personalDetailsSubmission("marital_status", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Single">Single</option>
                                <option value="Married">Married</option>
                            </select>
                        </div>
                         <div>
                            <h5>*Father's Name :</h5>
                            <input type="text" placeholder="Enter father's name" value={personalDetails.father_name} onChange={(e) => personalDetailsSubmission("father_name", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Mother's Name :</h5>
                            <input type="text" placeholder="Enter mothers's name" value={personalDetails.mother_name} onChange={(e) => personalDetailsSubmission("mother_name", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Address :</h5>
                            <textarea placeholder="Enter your address" value={personalDetails.address} onChange={(e) => personalDetailsSubmission("address", e.target.value)}></textarea>
                        </div>
                         <div>
                            <h5>*State :</h5>
                            <input type="text" placeholder="Enter state name" value={personalDetails.state} onChange={(e) => personalDetailsSubmission("state", e.target.value)} />
                        </div>
                         <div>
                            <h5>*District :</h5>
                            <input type="text" placeholder="Enter district name" value={personalDetails.district} onChange={(e) => personalDetailsSubmission("district", e.target.value)} />
                        </div>
                         <div>
                            <h5>*Pin / Zip Code :</h5>
                            <input 
                            type="text" 
                            pattern="[0-9]{6}"
                            minLength={6}
                            maxLength={6}
                            placeholder="Enter mothers's name" 
                            value={personalDetails.pincode} onChange={(e) => personalDetailsSubmission("pincode", e.target.value)} />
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

export default ApplicantPersonalDetails;