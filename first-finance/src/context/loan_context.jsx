import { createContext, useState } from "react";


export const LoanContext = createContext();

export const LoanProvider = ({children}) => {
    const [loanDetails, setLoanDetails] = useState([]);


    return(
        <LoanContext.Provider value={{
            loanDetails, setLoanDetails
        }}>
            {children}
        </LoanContext.Provider>
    )
}