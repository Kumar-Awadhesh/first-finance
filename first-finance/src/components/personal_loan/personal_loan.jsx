import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LoanContext } from "../../context/loan_context";


const PersonalLoan = () => {
    const [personalLoan, setPersonalLoan] = useState(() => {
        const personal_loan = sessionStorage.getItem("personal_loan");
        return personal_loan ? JSON.parse(personal_loan) : {
            personalLoanType: "", personalLoanAmount: "", personalLoanTenure: ""
        }
    })
    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar,
            personalDetailsBar, setPersonalDetailsBar, personalLoanStatusBars, setPersonalLoanStatusBars, businessLoanStatusbars,
            setBusinessLoanStatusbars, homeLoanStatusBars, setHomeLoanStatusBars
        } = useContext(LoanContext)
    const navigate = useNavigate();


    const personalLoanData = (data, value) => {
        setPersonalLoan(prev => ({ ...prev, [data]: value }))
    }


    const personalLoanSubmission = () => {
        if (personalLoan.personalLoanType === "" || personalLoan.personalLoanAmount === "" || personalLoan.personalLoanTenure === ""){
            alert("All fields are mandatory to fill!");
            return;
        }
        sessionStorage.setItem("personal_loan", JSON.stringify(personalLoan));
        setLoanDetails(prev => ({ ...prev, personalLoan }))
        setLoanSection(true);
        navigate("/applicant_personal_details")
    }


    useEffect(()=> {
        setProgressBar(true);
        setPersonalLoanStatusBars(true);
        setBusinessLoanStatusbars(false);
        setHomeLoanStatusBars(false);
    },[])
    


    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Personal Loan Details</h3>
                    <p className="alert-msg">
                        * Fill your Personal Loan form carefully and verify before submission. <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Purpose of Loan :</h5>
                            <select className="select-options" value={personalLoan.personalLoanType} onChange={(e) => personalLoanData("personalLoanType", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Wedding">Wedding</option>
                                <option value="Home Renovation">Home Renovation</option>
                                <option value="Travel">Travel</option>
                                <option value="Education">Education</option>
                                <option value="Medical">Medical</option>
                                <option value="Dept Consolidation">Dept Consolidation</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div>
                            <h5>*Loan Amount :</h5>
                            <input type="number" placeholder="Enter loan amount required" value={personalLoan.personalLoanAmount} onChange={(e) => personalLoanData("personalLoanAmount", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Loan Tenure :</h5>
                            <select className="select-options" value={personalLoan.personalLoanTenure} onChange={(e) => personalLoanData("personalLoanTenure", e.target.value)}>
                                <option value="">Select</option>
                                <option value="1">1 Years</option>
                                <option value="2">2 Years</option>
                                <option value="3">3 Years</option>
                                <option value="4">4 Years</option>
                                <option value="5">5 Years</option>
                                <option value="6">6 Years</option>
                            </select>
                        </div>
                    </div>

                    <div className="submit-btn-container"><button onClick={personalLoanSubmission} >Save & Next</button></div>
                </div>
            </main>
        </>
    )
}

export default PersonalLoan;