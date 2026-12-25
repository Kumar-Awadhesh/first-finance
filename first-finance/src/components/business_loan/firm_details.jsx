import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LoanContext } from "../../context/loan_context";


const FirmDetails = () => {
    const [firmDetails, setFirmDetails] = useState(() => {
        const firm_details = sessionStorage.getItem("firm_details");
        return firm_details ? JSON.parse(firm_details) : {
            business_type: "", industry_type: "", business_annual_income: "", business_pan: "", gstin: "",
            udyam: "", premise_owneship: ""
        }
    })
    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            businessDetailsBar, setBusinessDetailsBar, coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar,
            personalDetailsBar, setPersonalDetailsBar, personalLoanStatusBars, setPersonalLoanStatusBars, businessLoanStatusbars,
            setBusinessLoanStatusbars, homeLoanStatusBars, setHomeLoanStatusBars
        } = useContext(LoanContext)
    const navigate = useNavigate();


    const firmDetailsData = (data, value) => {
        setFirmDetails(prev => ({ ...prev, [data]: value }))
    }


    const firmDetailsSubmission = () => {
        if (firmDetails.firmDetailsType === "" || firmDetails.propertyValue === "" || firmDetails.loanAmount === "" || firmDetails.loanTenure === ""){
            alert("Fields mark with (*) are mandatory to fill!");
            return;
        }
        sessionStorage.setItem("firm_details", JSON.stringify(firmDetails));
        setLoanDetails(prev => ({ ...prev, firmDetails }))
        setBusinessDetailsBar(true);
        navigate("/business_loan")
    }


    useEffect(()=> {
        setProgressBar(true);
        setBusinessLoanStatusbars(true);
        setPersonalLoanStatusBars(false);
        setHomeLoanStatusBars(false);
    },[])
    


    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Business / Firm Details</h3>
                    <p className="alert-msg">
                        * Fill your Firm details carefully and verify before submission. <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Business Type :</h5>
                            <select className="select-options" value={firmDetails.business_type} onChange={(e) => firmDetailsData("business_type", e.target.value)}>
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
                            <h5>*Industry Type :</h5>
                            <select className="select-options" value={firmDetails.industry_type} onChange={(e) => firmDetailsData("industry_type", e.target.value)}>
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
                            <h5>*Business Annual Income :</h5>
                            <input 
                            type="number"
                            inputMode="numeric"
                            minLength={6}
                            placeholder="Enter business annual income"
                            value={firmDetails.business_annual_income}
                            onChange={(e)=> firmDetailsData("business_annual_income", e.target.value)}
                            />
                        </div>
                        <div>
                            <h5>Business PAN(Optional) :</h5>
                            <input 
                            type="text" 
                            inputMode="numric"
                            pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                            minLength={10}
                            maxLength={10}
                            placeholder="Enter pan number" 
                            value={firmDetails.business_pan} onChange={(e) => firmDetailsData("business_pan", e.target.value.toLocaleUpperCase())} />
                        </div>
                        <div>
                            <h5>GSTIN(Optional) :</h5>
                            <input 
                            type="text" 
                            inputMode="text"
                            minLength={15}
                            maxLength={15}
                            placeholder="Enter GSTIN number" 
                            value={firmDetails.gstin} onChange={(e) => firmDetailsData("gstin", e.target.value.toLocaleUpperCase())} />
                        </div>
                        <div>
                            <h5>UDYAM / MSME Registration Number(Optional) :</h5>
                            <input 
                            type="text" 
                            placeholder="UDYAM / MSME registration number" 
                            value={firmDetails.udyam} onChange={(e)=> firmDetailsData("udyam", e.target.value.toLocaleUpperCase())}
                            />
                        </div>
                        <div>
                            <h5>*Premise Ownership :</h5>
                            <select className="select-options" value={firmDetails.premise_ownership} onChange={(e) => firmDetailsData("premise_ownership", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Owned">Owned</option>
                                <option value="Rented">Rented</option>
                                <option value="Leased">Leased</option>
                                <option value="Industrial Estate">Industrial Estate</option>
                            </select>
                        </div>
                    </div>

                    <div className="submit-btn-container"><button onClick={firmDetailsSubmission} >Save & Next</button></div>
                </div>
            </main>
        </>
    )
}

export default FirmDetails;