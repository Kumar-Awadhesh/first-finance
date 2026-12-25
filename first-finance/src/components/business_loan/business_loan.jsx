import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LoanContext } from "../../context/loan_context";



const BusinessLoan = () => {
    const [businessLoan, setBusinessLoan] = useState(() => {
        const business_loan = sessionStorage.getItem("business_loan");
        return business_loan ? JSON.parse(business_loan) : {
            loan_type: "", loan_amount_requested: "", loan_purpose: "", preferred_tenure: ""
        }
    })
    const navigate = useNavigate()
    const { loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection,
        loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
        businessLoanBar, setBusinessLoanBar, coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar,
        personalDetailsBar, setPersonalDetailsBar, personalLoanStatusBars, setPersonalLoanStatusBars, businessLoanStatusbars,
        setBusinessLoanStatusbars, homeLoanStatusBars, setHomeLoanStatusBars
    } = useContext(LoanContext)


    const businessLoanData = (data, value) => {
        setBusinessLoan(prev => ({ ...prev, [data]: value }));
    }


    const businessLoanSubmission = () => {
        if (businessLoan.loan_type === "" || businessLoan.loan_amount_requested === "" || businessLoan.loan_purpose === ""
            || businessLoan.preferred_tenure === ""
        ) {
            return alert("Mark with (*) are mandatory to fill !")
        }
        sessionStorage.setItem("business_loan", JSON.stringify(businessLoan));
        setLoanDetails(prev => ({...prev, businessLoan}));
        setLoanSection(true);
        navigate("/loan_details")
    }


    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Home Loan and Home Loan Type</h3>
                    <p className="alert-msg">
                        * Fill your Business Loan form carefully and verify before submission. <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Business Loan Type :</h5>
                            <select className="select-options" value={businessLoan.loan_type} onChange={(e) => businessLoanData("loan_type", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Working Capital">Working Capital</option>
                                <option value="Term Loan">Term Loan</option>
                                <option value="Machinery Finance">Machinery Finance</option>
                            </select>
                        </div>
                        <div>
                            <h5>*Loan Amount Required :</h5>
                            <input
                                type="number"
                                inputMode="numeric"
                                placeholder="Enter loan amount required"
                                value={businessLoan.loan_amount_requested}
                                onChange={(e) => businessLoanData("loan_amount_requested", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Purpose of Loan :</h5>
                            <select className="select-options" value={businessLoan.loan_purpose} onChange={(e) => businessLoanData("loan_purpose", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Inventory">Inventory</option>
                                <option value="Firm Expansion">Firm Expansion</option>
                                <option value="Equipment Purchase">Equipment Purchase</option>
                            </select>
                        </div>
                        <div>
                            <h5>*Preferred Loan Tenure :</h5>
                            <select className="select-options" value={businessLoan.preferred_tenure} onChange={(e) => businessLoanData("preferred_tenure", e.target.value)}>
                                <option value="">Select Loan Tenure</option>
                                <option value="5">5 Years</option>
                                <option value="6">6 Years</option>
                                <option value="7">7 Years</option>
                                <option value="8">8 Years</option>
                                <option value="9">9 Years</option>
                                <option value="10">10 Years</option>
                            </select>
                        </div>
                    </div>

                    <div className="submit-btn-container">
                        <button onClick={() => navigate("/firm_details")}>Back</button>
                        <button onClick={businessLoanSubmission} >Save & Next</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default BusinessLoan;