import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LoanContext } from "../../context/loan_context";


const Profession = () => {
    const [profession, setProfession] = useState(()=> {
        const applicant_profession = sessionStorage.getItem("applicant_profession");
        return applicant_profession ? JSON.parse(applicant_profession) : {applicantProfession: ""}
    });
    const navigate = useNavigate();
    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar} = useContext(LoanContext);


    const professionSelection = (data, value) => {
        setProfession(prev => ({...prev, [data]: value}))
    }


    const professionSubmission = () => {
        if (profession.applicantProfession === ""){
            alert("Profession cannot be blank!")
        }
        sessionStorage.setItem("applicant_profession", JSON.stringify(profession));
        setLoanDetails(prev=> ({...prev, profession}));
        setProfessionSection(true);
        if(profession.applicantProfession === "Salaried"){
            navigate("/salary_details")
        }
        else if(profession.applicantProfession === "Self Employed / Business"){
            navigate("/business_details")
        }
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
                        * Select your profession carefully. <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Profession :</h5>
                            <select className="select-options" value={profession.applicantProfession} onChange={(e)=> professionSelection("applicantProfession", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Salaried">Salaried</option>
                                <option value="Self Employed / Business">Self Employed / Business</option>
                            </select>
                        </div>
                    </div>

                    <div className="submit-btn-container">
                        <button onClick={()=> navigate("/personal_details")}>Back</button>
                        <button onClick={professionSubmission} >Save & Next</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Profession;