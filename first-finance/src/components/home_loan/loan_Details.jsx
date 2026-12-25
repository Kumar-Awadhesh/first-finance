import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom"
import { LoanContext } from "../../context/loan_context";


const LoanDetails = () => {
    const [eligibleLoan, setEliginleLoan] = useState(null);
    const [loanEmi, setLoanEmi] = useState(null)
    const [personalAnnualIncome, setPersonalAnnualIncome] = useState(null);
    const navigate = useNavigate();

    const { loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
        loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
        coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar } = useContext(LoanContext);


    const homeLoan = JSON.parse(sessionStorage.getItem("home_loan"));
    const firmDetails = JSON.parse(sessionStorage.getItem("firm_details"));
    const businessLoan = JSON.parse(sessionStorage.getItem("business_loan"));
    const applicantProfession = JSON.parse(sessionStorage.getItem("applicant_business"));
    const personalLoan = JSON.parse(sessionStorage.getItem("personal_loan"));
    
    const profession = JSON.parse(sessionStorage.getItem("applicant_profession"));
    let annualIncome = null
    if (profession.applicantProfession === "Salaried"){
        const applicantSalary = JSON.parse(sessionStorage.getItem("applicant_salary_data"))
        annualIncome += Number(applicantSalary.monthly_salary) * 12
    }else{
        annualIncome += Number(applicantProfession.annual_income) * 12
    }


    useEffect(() => {
        if (homeLoan) {
            const loanOffered = (Number(homeLoan?.propertyValue) * 80 / 100)
            const interest = Number(loanOffered * 12 / 100 * 1 / 12)
            const tenure = (Number(homeLoan.loanTenure) * 12)
            const emi = Number(Math.ceil(loanOffered / tenure))
            setLoanEmi(interest + emi)
            setEliginleLoan(loanOffered)
        }
        else if (firmDetails) {
            const businessIncome = Number(firmDetails?.business_annual_income) * Number(businessLoan?.preferred_tenure);
            if ((businessIncome * 80 / 100) > Number(businessLoan.loan_amount_requested)) {

                const interest = Number(businessIncome.loan_amount_requested) * (12 / 100 * 1 / 12)
                const tenure = (Number(businessLoan?.preferred_tenure) * 12)
                const emi = Number(Math.ceil(Number(businessIncome.loan_amount_requested) / tenure))
                setLoanEmi(interest + emi)
                setEliginleLoan(Number(businessIncome.loan_amount_requested))
            }
            else {
                const loanOffered = (Number(businessIncome) * 80 / 100)
                const interest = Number(loanOffered * 12 / 100 * 1 / 12)
                const tenure = (Number(businessLoan?.preferred_tenure) * 12)
                const emi = Number(Math.ceil(loanOffered / tenure))
                setLoanEmi(interest + emi)
                setEliginleLoan(loanOffered)
            }
        }
        else if (personalLoan) {
            const applicantIncome = Number(applicantProfession?.annual_income) * Number(personalLoan?.LoanTenure);
            if ((applicantIncome * 80 / 100) > Number(personalLoan.personalLoanAmount)) {

                const interest = Number(personalLoan.personalLoanAmount) * (12 / 100 * 1 / 12)
                const tenure = (Number(personalLoan?.LoanTenure) * 12)
                const emi = Number(Math.ceil(Number(personalLoan.personalLoanAmount) / tenure))
                setLoanEmi(interest + emi)
                setEliginleLoan(Number(personalLoan.personalLoanAmount))
                setPersonalAnnualIncome(annualIncome)
            }
            else {
                const loanOffered = (Number(applicantIncome) * 80 / 100)
                const interest = Number(loanOffered * 12 / 100 * 1 / 12)
                const tenure = (Number(personalLoan?.LoanTenure) * 12)
                const emi = Number(Math.ceil(loanOffered / tenure))
                setLoanEmi(interest + emi)
                setEliginleLoan(loanOffered)
                setPersonalAnnualIncome(annualIncome);
            }
        }
    }, [])
    

    const loanDetailsSubmission = () => {
        if (homeLoan) {
            const loan_details = {
                homeLoanType: homeLoan?.homeLoanType,
                propertyValue: homeLoan?.propertyValue,
                loanRequested: homeLoan?.loanAmount,
                eligibleLoan: eligibleLoan,
                loanTenure: homeLoan?.loanTenure,
                monthlyEmi: loanEmi
            }

            sessionStorage.setItem("evaluate_loan", JSON.stringify(loan_details))
            setLoanDetails(prev => ({ ...prev, loan_details }))
            setLoanDetailsBar(true);
            navigate('/personal_details')
        }
        else if (businessLoan) {
            const loan_details = {
                businessLoanType: businessLoan?.loan_type,
                businessAnnualIncome: businessLoan?.business_annual_income,
                loanRequested: businessLoan?.loan_amount_requested,
                eligibleLoan: eligibleLoan,
                loanTenure: businessLoan?.preferred_tenure,
                monthlyEmi: loanEmi
            }
            sessionStorage.setItem("evaluate_loan", JSON.stringify(loan_details))
            setLoanDetails(prev => ({ ...prev, loan_details }))
            setLoanDetailsBar(true); 
            navigate("/personal_details")
        }
        else if (personalLoan) {
            const loan_details = {
                personalLoanType: personalLoan?.personalLoanType,
                applicantAnnualIncome: firmDetails?.annual_income,
                loanRequested: personalLoan?.LoanAmount,
                eligibleLoan: eligibleLoan,
                loanTenure: personalLoan?.LoanTenure,
                monthlyEmi: loanEmi
            }
            sessionStorage.setItem("evaluate_loan", JSON.stringify(loan_details))
            setLoanDetails(prev => ({ ...prev, loan_details }))
            setLoanDetailsBar(true);
            navigate('/co-applicant_details')
        }
    }
    // console.log(personalLoan)
    // console.log(annualIncome)


    useEffect(() => {
        setProgressBar(true)
    }, [])



    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Loan Details and Loan Tenure Details</h3>
                    <p className="alert-msg">
                        * Confirm your home loan type, property value, loan tenure, eligible amount and monthly EMI</p>
                    {
                        homeLoan &&
                        <div className="front-container">
                            <div>
                                <h5>Home Loan Type :</h5>
                                <h5>
                                    {homeLoan?.homeLoanType}
                                    <p>Loan requested for {homeLoan?.homeLoanType}</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Estimated Property Value :</h5>
                                <h5>{homeLoan?.propertyValue}
                                    <p>Purchased property estimated value</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Loan Requested :</h5>
                                <h5>{homeLoan?.loanAmount}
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
                                    {homeLoan?.loanTenure} Years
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
                    }
                    {
                        businessLoan &&
                        <div className="front-container">
                            <div>
                                <h5>Business Loan Type :</h5>
                                <h5>
                                    {businessLoan?.loan_type}
                                    <p>Loan requested for {businessLoan?.loan_type}</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Business Annual Income :</h5>
                                <h5>{firmDetails?.business_annual_income}
                                    <p>Business gross annual income</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Loan Requested :</h5>
                                <h5>{businessLoan?.loan_amount_requested}
                                    <p>Business loan amount requested</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Eligible Loan Amount :</h5>
                                <h5>
                                    {eligibleLoan}
                                    <p>Loan eligibility is subject to business income</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Loan Tenure :</h5>
                                <h5>
                                    {businessLoan?.preferred_tenure} Years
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
                    }
                    {
                        personalLoan &&
                        <div className="front-container">
                            <div>
                                <h5>Personal Loan Type :</h5>
                                <h5>
                                    {personalLoan?.personalLoanType}
                                    <p>Loan requested for {personalLoan?.personalLoanType}</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Personal Annual Income :</h5>
                                <h5>{firmDetails?.annual_income}
                                    <p>Personal gross annual income</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Loan Requested :</h5>
                                <h5>{personalLoan?.personalLoanAmount}
                                    <p>Personal loan amount requested</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Eligible Loan Amount :</h5>
                                <h5>
                                    {eligibleLoan}
                                    <p>Loan eligibility is subject to professional / business income</p>
                                </h5>
                            </div>
                            <div>
                                <h5>Loan Tenure :</h5>
                                <h5>
                                    {personalLoan?.personalLoanTenure} Years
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
                    }

                    <div className="submit-btn-container">
                        <button onClick={() => {
                            if (homeLoan) {
                                navigate("/home_loan_details")
                            } else if (businessLoan) {
                                navigate("/business_loan")
                            }else if(personalLoan){
                                navigate("/personal_loan")
                            }
                        }}>Change</button>
                        <button onClick={loanDetailsSubmission} >Save & Next</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default LoanDetails;