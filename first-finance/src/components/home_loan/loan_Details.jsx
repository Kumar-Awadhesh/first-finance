import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom"
import { LoanContext } from "../../context/loan_context";


const LoanDetails = () => {
    const [eligibleLoan, setEliginleLoan] = useState(null);
    const [loanEmi, setLoanEmi] = useState(null)
    const navigate = useNavigate();

    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar} = useContext(LoanContext);


    const loanData = JSON.parse(sessionStorage.getItem("home_loan"))
    useEffect(() => {
        const loanOffered = (Number(loanData?.propertyValue) * 80 / 100)
        const interest = Number(loanOffered * 12 / 100 * 1 / 12)
        const tenure = (Number(loanData.loanTenure) * 12)
        const emi = Number(Math.ceil(loanOffered / tenure) )
        setLoanEmi(interest + emi)
        setEliginleLoan(loanOffered)
    },[])
    

    const loanDetailsSubmission = () => {
        const loan_details = {
            homeLoanType: loanData.homeLoanType,
            propertyValue: loanData.propertyValue,
            loanRequested: loanData.loanAmount,
            eligibleLoan: eligibleLoan,
            loanTenure: loanData.loanTenure,
            monthlyEmi: loanEmi
        }
        sessionStorage.setItem("evaluate_loan", JSON.stringify(loan_details))
        setLoanDetails(prev=> ({...prev, loan_details}))
        setLoanDetailsBar(true);
        navigate('/personal_details')
    }


    useEffect(()=> {
        setProgressBar(true)
    },[])
    


    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Loan Details and Loan Tenure Details</h3>
                    <p className="alert-msg">
                        * Confirm your home loan type, property value, loan tenure, eligible amount and monthly EMI</p>
                    <div className="front-container">
                        <div>
                            <h5>Home Loan Type :</h5>
                            <h5>
                                {loanData?.homeLoanType}
                                <p>Loan requested for {loanData?.homeLoanType}</p>
                            </h5>
                        </div>
                        <div>
                            <h5>Estimated Property Value :</h5>
                            <h5>{loanData?.propertyValue}
                                <p>Purchased property estimated value</p>
                            </h5>
                        </div>
                        <div>
                            <h5>Loan Requested :</h5>
                            <h5>{loanData?.loanAmount}
                                <p>Home loan amount requested</p>
                            </h5>
                        </div>
                        <div>
                            <h5>Eligible Loan Amount :</h5>
                            <h5>
                                {eligibleLoan}
                                <p>Loan eligibilities 80% of property value</p>
                            </h5>
                        </div>
                        <div>
                            <h5>Loan Tenure :</h5>
                            <h5>
                                {loanData?.loanTenure} Years
                                <p>Total loan tenure</p>
                            </h5>
                        </div>
                        <div>
                            <h5>Monthly EMI :</h5>
                            <h5>
                                {loanEmi}
                                <p>EMI per month with included interest</p>
                            </h5>
                        </div>
                    </div>

                    <div className="submit-btn-container">
                        <button onClick={()=> navigate("/home_loan_details")}>Change</button>
                        <button onClick={loanDetailsSubmission} >Save & Next</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default LoanDetails;