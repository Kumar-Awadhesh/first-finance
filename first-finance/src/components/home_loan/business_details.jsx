import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LoanContext } from "../../context/loan_context";


const BusinessDetails = () => {
    const [applicantBusiness, setApplicantBusiness] = useState(()=> {
        const business = sessionStorage.getItem("applicant_business");
        return business ? JSON.parse(business) : {
            firm_name: "", firm_age: "", annual_income: "", business_annual_income: "",
            firm_establisment_date: "", firm_address: ""        
        }
    });
    const navigate = useNavigate();
    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar} = useContext(LoanContext);


    const businessSubmission = (data, value) => {
        setApplicantBusiness(prev=> ({...prev, [data]: value}))
    }


    const businessDetailsSubmission = () => {
        sessionStorage.setItem("applicant_business", JSON.stringify(applicantBusiness))
        setLoanDetails(prev=> ({...prev, applicantBusiness}));
        setIncomeDetails(true);
        loanDetails.homeLoan ?
        navigate('/co-applicant_details') :
        navigate('/loan_details')
    }


     useEffect(()=> {
        setProgressBar(true)
    },[])
    


    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Professional Details</h3>
                    <p className="alert-msg">
                        * Fill your business details carefully! <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Firm Name :</h5>
                            <input type="text" placeholder="Enter business name" value={applicantBusiness.firm_name} onChange={(e) => businessSubmission("firm_name", e.target.value)} />
                        </div>
                        
                        <div>
                            <h5>*Business Age (In Years) :</h5>
                            <select className="select-options" value={applicantBusiness.firm_age} onChange={(e)=> businessSubmission("firm_age", e.target.value)}>
                                <option value="">Select</option>
                                <option value="1">1 Year</option>
                                <option value="2">2 Years</option>
                                <option value="3">3 Years</option>
                                <option value="4">4 Years</option>
                                <option value="5">5 Years</option>
                                <option value="More than 5 year">More Than 5 Years</option>
                            </select>
                        </div>
                        <div>
                            <h5>*Gross Annual Income :</h5>
                            <input type="number" placeholder="Enter gross annual income" value={applicantBusiness.annual_income} onChange={(e) => businessSubmission("annual_income", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Firm Establisment Date :</h5>
                            <input type="date" value={applicantBusiness.firm_establisment_date} onChange={(e) => businessSubmission("firm_establisment_date", e.target.value)} />
                        </div>
                         <div>
                            <h5>*Firm Address :</h5>
                            <textarea type="text" placeholder="Enter firm address" value={applicantBusiness.firm_address} onChange={(e) => businessSubmission("firm_address", e.target.value)} />
                        </div>
                    </div>

                    <div className="submit-btn-container"><button onClick={businessDetailsSubmission} >Save & Next</button></div>
                </div>
            </main>
        </>
    )
}

export default BusinessDetails;