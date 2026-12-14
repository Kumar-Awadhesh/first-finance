import { useEffect, useContext } from "react";
import { LoanContext } from "../context/loan_context";
import { useNavigate } from "react-router-dom";



const Home = () => {
    const navigate = useNavigate();
    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar} = useContext(LoanContext);



    useEffect(()=> {
        setProgressBar(false)
    },[])



    return (
        <>
            <main>
                <div className="card bg-dark text-white">
                    <img src="images/finance.jpg" className="card-img" alt="dashboard image" />
                    <div className="card-img-overlay">
                        <h5 className="card-title">For Your Need</h5>
                        <p className="card-text">We are here for your every need of finance.</p>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Home;