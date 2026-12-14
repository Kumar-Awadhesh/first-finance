import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LoanContext } from "../../context/loan_context";


const SalaryDetails = () => {
    const [salaryData, setSalaryData] = useState(()=> {
        const salary = sessionStorage.getItem("applicant_salary_data");
        return salary ? JSON.parse(salary) : {
            company_name: "", monthly_salary: "", work_experience: "", payment_mode: ""
        }
    });
    const navigate = useNavigate();
    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar} = useContext(LoanContext);


    const salaryDetails = (data, value) => {
        setSalaryData(prev => ({...prev, [data]: value}))
    }


    const salarySubmission = () => {
        if (salaryData.company_name === "" || salaryData.monthly_salary === "" || salaryData.work_experience === "" || salaryData.payment_mode === ""){
            alert("All fields are mandatory to fill!")
        }
        sessionStorage.setItem("applicant_salary_data", JSON.stringify(salaryData));
        setLoanDetails(prev=> ({...prev, salaryData}))
        setIncomeDetails(true);
        navigate('/co-applicant_details')
    }


     useEffect(()=> {
        setProgressBar(true)
    },[])

   

    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Salary and Organization Details </h3>
                    <p className="alert-msg">
                        * Fill your employer details and your work details carefully according to your work. <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Company Name :</h5>
                            <input type="text" placeholder="Enter organization name" value={salaryData.company_name} onChange={(e) => salaryDetails("company_name", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Monthly Salary :</h5>
                            <input type="number" placeholder="Enter loan amount required" value={salaryData.monthly_salary} onChange={(e) => salaryDetails("monthly_salary", e.target.value)} />
                        </div>
                        <div>
                            <h5>*Work Experience (In Years) :</h5>
                            <select className="select-options" value={salaryData.work_experience} onChange={(e)=> salaryDetails("work_experience", e.target.value)}>
                                <option value="">Select</option>
                                <option value="1">1 Year</option>
                                <option value="2">2 Years</option>
                                <option value="3">3 Years</option>
                                <option value="4">4 Years</option>
                                <option value="5">5 Years</option>
                                <option value="More Than 5 Years">More Than 5 Years</option>
                            </select>
                        </div>
                        <div>
                            <h5>*Payment Mode :</h5>
                            <select className="select-options" value={salaryData.payment_mode} onChange={(e)=> salaryDetails("payment_mode", e.target.value)}>
                                <option value="">Select</option>
                                <option value="Bank">Bank</option>
                                <option value="Cheque">Cheque</option>
                                <option value="Cash">Cash</option>
                            </select>
                        </div>
                    </div>

                    <div className="submit-btn-container">
                        <button onClick={()=> navigate("/profession")}>Back</button>
                        <button onClick={salarySubmission} >Save & Next</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default SalaryDetails;