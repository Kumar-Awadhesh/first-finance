import { createContext, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";


export const LoanContext = createContext();

export const LoanProvider = ({children}) => {
    const [loanDetails, setLoanDetails] = useState([]);
    const [progressBar, setProgressBar] = useState(false);
    const [loanSection, setLoanSection] = useState(false);
    const [loanDetailsBar, setLoanDetailsBar] = useState(false);
    const [professionSection, setProfessionSection] = useState(false);
    const [incomeDetails, setIncomeDetails] = useState(false);
    const [businessDetailsBar, setBusinessDetailsBar] = useState(false);
    const [coApplicantDetails, setCoApplicantDetails] = useState(false);
    const [documentSection, setDocumenteSection] = useState(false);
    const [previewBar, setPreviewBar] = useState(false);
    const [personalDetailsBar, setPersonalDetailsBar] = useState(false);
    const [homeLoanStatusBars, setHomeLoanStatusBars] = useState(false);
    const [personalLoanStatusBars, setPersonalLoanStatusBars] = useState(false);
    const [businessLoanStatusbars, setBusinessLoanStatusbars] = useState(false);


    return(
        <LoanContext.Provider value={{
            loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails, businessDetailsBar, setBusinessDetailsBar,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar, 
            personalDetailsBar, setPersonalDetailsBar, homeLoanStatusBars, setHomeLoanStatusBars, businessLoanStatusbars, setBusinessLoanStatusbars,
            personalLoanStatusBars, setPersonalLoanStatusBars
        }}>
            {children}
        </LoanContext.Provider>
    )
}

const ScrollTop = () => {
    const {pathname} = useLocation();

    useEffect(()=> {
        window.scrollTo({top: 0, left: 0, behavior: "instant"});
    },[pathname])

    return null;
}

export default ScrollTop;