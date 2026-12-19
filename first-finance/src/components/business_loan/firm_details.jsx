import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LoanContext } from "../../context/loan_context";


const BusinessLoan = () => {
    const [businessLoan, setBusinessLoan] = useState(() => {
        const home_loan = sessionStorage.getItem("home_loan");
        return home_loan ? JSON.parse(home_loan) : {
            businessLoanType: "", propertyValue: "", loanAmount: "", loanTenure: ""
        }
    })
    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar,
            personalDetailsBar, setPersonalDetailsBar} = useContext(LoanContext)
    const navigate = useNavigate();


    const businessLoanData = (data, value) => {
        setBusinessLoan(prev => ({ ...prev, [data]: value }))
    }


    const businessLoanSubmission = () => {
        if (businessLoan.businessLoanType === "" || businessLoan.propertyValue === "" || businessLoan.loanAmount === "" || businessLoan.loanTenure === ""){
            alert("All fields are mandatory to fill!");
            return;
        }
        sessionStorage.setItem("home_loan", JSON.stringify(businessLoan));
        setLoanDetails(prev => ({ ...prev, businessLoan }))
        setLoanSection(true);
        navigate("/loan_details")
    }


    useEffect(()=> {
        setProgressBar(true)
    },[])
    


    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Business Loan Details</h3>
                    <p className="alert-msg">
                        * Fill your Business Loan form carefully and verify before submission. <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Business Type :</h5>
                            <select className="select-options" value={businessLoan.business_type} onChange={(e) => businessLoanData("business_type", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Proprietorship">Proprietorship</option>
                                <option value="Partnership">Partnership</option>
                                <option value="LLP">LLP</option>
                                <option value="Private Limited">Private Limited</option>
                                <option value="Public Limited">Public Limited</option>
                                <option value="OPC">OPC</option>
                            </select>
                        </div>
                        <div>
                            <h5>Industry Type :</h5>
                            <select className="select-options" value={businessLoan.industry_type} onChange={(e) => businessLoanData("industry_type", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Manufacturing">Manufacturing</option>
                                <option value="Trading/Wholesale">Trading/Wholesale</option>
                                <option value="Retail">Retail</option>
                                <option value="Services">Services</option>
                                <option value="IT">IT</option>
                                <option value="Healthcare">Healthcare</option>
                                <option value="Logistics">Logistics</option>
                            </select>
                        </div>
                        <div>
                            <h5>Business PAN(Optional) :</h5>
                            <input 
                            type="text" 
                            inputMode="numric"
                            pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                            minLength={10}
                            maxLength={10}
                            placeholder="Enter property 
                            value" value={businessLoan.business_pan} onChange={(e) => businessLoanData("business_pan", e.target.value.toLocaleUpperCase())} />
                        </div>
                        <div>
                            <h5>GSTIN(Optional) :</h5>
                            <input 
                            type="number" 
                            inputMode="numeric"
                            minLength={15}
                            maxLength={15}
                            placeholder="Enter loan amount required" 
                            value={businessLoan.gstin} onChange={(e) => businessLoanData("gstin", e.target.value.toLocaleUpperCase())} />
                        </div>
                        <div>
                            <h5>UDYAM / MSME Registration Number(Optional) :</h5>
                            <input 
                            type="text" 
                            placeholder="UDYAM / MSME registration number" 
                            value={businessLoan.udyam} onChange={(e)=> businessLoanData("udyam", e.target.value.toLocaleUpperCase())}
                            />
                        </div>
                        <div>
                            <h5>Premise Ownership :</h5>
                            <select className="select-options" value={businessLoan.premise_ownership} onChange={(e) => businessLoanData("premise_ownership", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Owned">Owned</option>
                                <option value="Rented">Rented</option>
                                <option value="Leased">Leased</option>
                                <option value="Industrial Estate">Industrial Estate</option>
                            </select>
                        </div>
                    </div>

                    <div className="submit-btn-container"><button onClick={businessLoanSubmission} >Save & Next</button></div>
                </div>
            </main>
        </>
    )
}

export default BusinessLoan;