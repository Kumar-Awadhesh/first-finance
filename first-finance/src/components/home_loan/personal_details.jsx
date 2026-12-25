import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom"
import { LoanContext } from "../../context/loan_context";


const PersonalDetails = () => {
    const [personalDetails, setPersonalDetails] = useState(() => {
        const userDetails = sessionStorage.getItem("applicant_details");
        return userDetails ? JSON.parse(userDetails) : {
            full_name: "", date_of_birth: "", mobile_number: "", pan_number: "",
            aadhaar_number: "", marital_status: "", address: ""
        }
    })
    const navigate = useNavigate();
    const { loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
        loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
        coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar } = useContext(LoanContext);


    const userRegistration = (data, value) => {
        setPersonalDetails(prev => ({ ...prev, [data]: value }))
    }


    const personalDetailsSubmission = () => {
        if (personalDetails.full_name === "" || personalDetails.date_of_birth === "" || personalDetails.mobile_number === "" ||
            personalDetails.pan_number === "" || personalDetails.aadhaar_number === "" || personalDetails.marital_status === "" ||
            personalDetails.address === ""
        ) {
            alert("All fields are mandatory to fill!");
            return;
        }
        sessionStorage.setItem("applicant_details", JSON.stringify(personalDetails))
        setLoanDetails(prev => ({ ...prev, personalDetails }))
        setPersonalDetailsBar(true);
        loanDetails?.businessLoan ?
        navigate("/co-applicant_details") :
        navigate('/profession')

    }


     useEffect(()=> {
        setProgressBar(true)
    },[])



    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Personal Details</h3>
                    <p className="alert-msg">* Fill your personal details carefully, according to your government ID. <br />
                        * Any mistake to your details will lead to cancellation of your loan application. <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Full Name :</h5>
                            <input type="text" placeholder="Enter full name" value={personalDetails.full_name} onChange={(e) => userRegistration("full_name", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Date of Birth :</h5>
                            <input type="date" placeholder="Select your date of birth" value={personalDetails.date_of_birth} onChange={(e) => userRegistration("date_of_birth", e.target.value)} />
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
                            value={personalDetails.mobile_number} onChange={(e) => userRegistration("mobile_number", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Pan Number :</h5>
                            <input 
                            type="text" 
                            placeholder="Enter pan number" 
                            pattern="/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/"
                            minLength={10}
                            maxLength={10}
                            value={personalDetails.pan_number} onChange={(e) => userRegistration("pan_number", e.target.value.toUpperCase())} />
                        </div>
                        <div>
                            <h5>*Aadhaar Number :</h5>
                            <input 
                            type="text" 
                            inputMode="numeric"
                            pattern="[0-9]{12}"
                            maxLength={12}
                            minLength={12}
                            placeholder="Enter aadhaar number" 
                            value={personalDetails.aadhaar_number} onChange={(e) => userRegistration("aadhaar_number", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Marital Status :</h5>
                            <select className="select-options" value={personalDetails.marital_status} onChange={(e) => userRegistration("marital_status", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Single">Single</option>
                                <option value="Married">Married</option>
                            </select>
                        </div>
                        <div>
                            <h5>*Address :</h5>
                            <textarea placeholder="Enter your address" value={personalDetails.address} onChange={(e) => userRegistration("address", e.target.value)}></textarea>
                        </div>
                    </div>

                    <div className="submit-btn-container">
                        <button onClick={() => navigate("/profession")}>Back</button>
                        <button onClick={personalDetailsSubmission} >Save & Next</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default PersonalDetails;