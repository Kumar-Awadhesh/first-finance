import { useState, useContext } from "react";
import { LoanContext } from "../../context/loan_context";
import { useNavigate } from "react-router-dom";


const LoanPreview = () => {



    const navigate = useNavigate();
    const {loanDetails, setLoanDetails} = useContext(LoanContext);


    const loanPreviewSubmission = () => {

    }
    console.log(loanDetails)

    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Loan Details and Loan Tenure Details</h3>
                    <div className="front-container">
                        <div>
                            <h5>Home Loan Type :</h5>
                            <h5>
                                {}
                            </h5>
                        </div>
                        <div>
                            <h5>Estimated Property Value :</h5>
                            <h5>{}
                            </h5>
                        </div>
                        <div>
                            <h5>Loan Requested :</h5>
                            <h5>{}
                            </h5>
                        </div>
                        <div>
                            <h5>Eligible Loan Amount :</h5>
                            <h5>
                                {}
                            </h5>
                        </div>
                        <div>
                            <h5>Loan Tenure :</h5>
                            <h5>
                                {}
                            </h5>
                        </div>
                        <div>
                            <h5>Monthly EMI :</h5>
                            <h5>
                                {}
                            </h5>
                        </div>
                    </div>

                    <div className="submit-btn-container"><button onClick={loanPreviewSubmission} >Submit</button></div>
                </div>
            </main>
        </>
    )
}

export default LoanPreview;