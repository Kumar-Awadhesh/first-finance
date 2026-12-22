import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";



const BusinessLoan = () => {
    const [businessDetails, setBusinessDetails] = useState(() => {
        const business_details = sessionStorage.getItem("buniness_details");
        business_details ? JSON.parse(business_details) : {
            loan_type: "", loan_amount_requested: "", loan_purpose: "", preferred_tenure: ""
        }
    })


    const businessLoanData = (data, value) => {
        setBusinessDetails(prev => ({...prev, [data]: value}));
    }


    const businessDetailsSubmission = () => {
        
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
                            <select className="select-options" value={businessDetails.loan_type} onChange={(e) => businessLoanData("loan_type", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Working Capital">Working Capital</option>
                                <option value="Term Loan">Term Loan</option>
                                <option value="Machinery Finance">Machinery Finance</option>
                            </select>
                        </div>
                        <div>
                            <h5>*Loan Amount Required :</h5>
                            <input type="number" placeholder="Enter loan amount required" value={businessDetails.loan_amount_requested} onChange={(e) => businessLoanData("loan_amount_requested", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Purpose of Loan :</h5>
                            <select className="select-options" value={businessDetails.loan_purpose} onChange={(e) => businessLoanData("loan_purpose", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Inventory">Inventory</option>
                                <option value="Firm Expansion">Firm Expansion</option>
                                <option value="Equipment Purchase">Equipment Purchase</option>
                            </select>
                        </div>
                        <div>
                            <h5>*Preferred Loan Tenure :</h5>
                            <select className="select-options" value={businessDetails.preferred_tenure} onChange={(e) => businessLoanData("preferred_tenure", e.target.value)}>
                                <option value="">Select Loan Tenure</option>
                                <option value="5 Years">5 Years</option>
                                <option value="6 Years">6 Years</option>
                                <option value="7 Years">7 Years</option>
                                <option value="8 Years">8 Years</option>
                                <option value="9 Years">9 Years</option>
                                <option value="10 Years">10 Years</option>
                            </select>
                        </div>
                    </div>

                    <div className="submit-btn-container"><button onClick={businessDetailsSubmission} >Save & Next</button></div>
                </div>
            </main>
        </>
    )
}