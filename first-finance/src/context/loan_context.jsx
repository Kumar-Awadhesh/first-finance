import { createContext, useState } from "react";


export const LoanContext = createContext();

export const LoanProvider = ({children}) => {
    const [loanDetails, setLoanDetails] = useState([]);
    const [progressBar, setProgressBar] = useState(true);
    const [loanSection, setLoanSection] = useState(false);
    const [loanDetailsBar, setLoanDetailsBar] = useState(false);
    const [professionSection, setProfessionSection] = useState(false);
    const [incomeDetails, setIncomeDetails] = useState(false);
    const [coApplicantDetails, setCoApplicantDetails] = useState(false);
    const [documentSection, setDocumenteSection] = useState(false);
    const [previewBar, setPreviewBar] = useState(false);
    const [personalDetailsBar, setPersonalDetailsBar] = useState(false);


    return(
        <LoanContext.Provider value={{
            loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar, 
            personalDetailsBar, setPersonalDetailsBar
        }}>
            {children}
        </LoanContext.Provider>
    )
}