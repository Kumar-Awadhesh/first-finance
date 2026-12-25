import { useState, useContext } from "react";
import { LoanContext } from "../context/loan_context";


const ProgressBar = () => {
    const { loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection,
        loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
        coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar,
        personalDetailsBar, setPersonalDetailsBar, homeLoanStatusBars, setHomeLoanStatusBars, businessLoanStatusbars, setBusinessLoanStatusbars,
        personalLoanStatusBars, setPersonalLoanStatusBars, businessDetailsBar, setBusinessDetailsBar } = useContext(LoanContext);



    return (
        <>
            {progressBar && homeLoanStatusBars &&
                <main className={progressBar ? "progress-bar-active" : "progress-bar-inactive"}>
                    <div className={loanSection ? "progress-active" : "progress-inactive"}>Loan Section</div>
                    <div className={loanDetailsBar ? "progress-active" : "progress-inactive"}>Loan Details</div>
                    <div className={personalDetailsBar ? "progress-active" : "progress-inactive"}>Personal Details</div>
                    <div className={professionSection ? "progress-active" : "progress-inactive"}>Profession Section</div>
                    <div className={incomeDetails ? "progress-active" : "progress-inactive"}>Income Details</div>
                    <div className={coApplicantDetails ? "progress-active" : "progress-inactive"}>Co-Applicant Details</div>
                    <div className={documentSection ? "progress-active" : "progress-inactive"}>Document Section</div>
                    <div className={previewBar ? "progress-active" : "progress-inactive"}>Preview & Submit</div>
                </main>
            }
            {
                progressBar && personalLoanStatusBars &&
                <main className={progressBar ? "progress-bar-active" : "progress-bar-inactive"}>
                    <div className={loanSection ? "progress-active" : "progress-inactive"}>Loan Section</div>
                    <div className={personalDetailsBar ? "progress-active" : "progress-inactive"}>Personal Details</div>
                    <div className={professionSection ? "progress-active" : "progress-inactive"}>Profession Section</div>
                    <div className={incomeDetails ? "progress-active" : "progress-inactive"}>Income Details</div>
                    <div className={loanDetailsBar ? "progress-active" : "progress-inactive"}>Loan Details</div>
                    <div className={coApplicantDetails ? "progress-active" : "progress-inactive"}>Co-Applicant Details</div>
                    <div className={documentSection ? "progress-active" : "progress-inactive"}>Document Section</div>
                    <div className={previewBar ? "progress-active" : "progress-inactive"}>Preview & Submit</div>
                </main>
            }
            {
                progressBar && businessLoanStatusbars &&
                <main className={progressBar ? "progress-bar-active" : "progress-bar-inactive"}>
                    <div className={businessDetailsBar ? "progress-active" : "progress-inactive"}>Business Details</div>
                    <div className={loanSection ? "progress-active" : "progress-inactive"}>Loan Section</div>
                    <div className={loanDetailsBar ? "progress-active" : "progress-inactive"}>Loan Details</div>
                    <div className={personalDetailsBar ? "progress-active" : "progress-inactive"}>Personal Details</div>
                    <div className={coApplicantDetails ? "progress-active" : "progress-inactive"}>Co-Applicant Details</div>
                    <div className={documentSection ? "progress-active" : "progress-inactive"}>Document Section</div>
                    <div className={previewBar ? "progress-active" : "progress-inactive"}>Preview & Submit</div>
                </main>
            }
        </>
    )
}

export default ProgressBar;