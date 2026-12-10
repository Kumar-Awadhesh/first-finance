import { useState, useContext } from "react";
import { LoanContext } from "../context/loan_context";


const ProgressBar = () => {
    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewbBar, setPreviewBar,
            personalDetailsBar, setPersonalDetailsBar} = useContext(LoanContext);



    return(
        <>
            { progressBar &&
                <main className={progressBar ? "progress-bar-active" : "progress-bar-inactive"}>
                    <div className={loanSection ? "progress-active" : "loan-section-inactive"}>Loan Section</div>
                    <div className={loanDetailsBar ? "progress-active" : "loan-details-inactive"}>Loan Details</div>
                    <div className={personalDetailsBar ? "progress-active" : "personal-details-inactive"}>Personal Details</div>
                    <div className={professionSection ? "progress-active" : "profession-section-inactive"}>Profession Section</div>
                    <div className={incomeDetails ? "progress-active" : "income-details-inactive"}>Income Details</div>
                    <div className={coApplicantDetails ? "progress-active" : "co-applicant-details-inactive"}>Co-Applicant Details</div>
                    <div className={documentSection ? "progress-active" : "document-section-inactive"}>Document Section</div>
                    <div className={previewbBar ? "progress-active" : "preview-bar-inactive"}>Preview & Submit</div>
                </main>
        }
        </>
    )
}

export default ProgressBar;