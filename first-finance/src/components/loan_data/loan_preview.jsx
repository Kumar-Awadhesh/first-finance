import { useState, useEffect, useContext } from "react";
import { LoanContext } from "../../context/loan_context";
import { useNavigate } from "react-router-dom";


const LoanPreview = () => {


    const navigate = useNavigate();
    const { loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
        loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
        coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar } = useContext(LoanContext);


    const loanPreviewSubmission = () => {
        setPreviewBar(true);

    }
    console.log(loanDetails)

    if (loanDetails.length === 0) {
        navigate("/")
    }


    useEffect(() => {
        setProgressBar(true);
    }, [])



    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Loan Details and Loan Preview</h3>
                    <p className="alert-msg">* Verify Loan Details and applicant and Co-Applicant Details <br />
                        * If You need to make any changes to the application form, click edit button and make any neccesary changes.
                    </p>
                    <div className="front-container">
                        {
                            loanDetails.homeLoan &&
                            <div>
                                <div>
                                    <h5>Home Loan Type :</h5>
                                    <h5>
                                        {loanDetails?.homeLoan?.homeLoanType}
                                    </h5>
                                </div>
                                <div>
                                    <h5>Loan Amount :</h5>
                                    <h5>{loanDetails?.homeLoan?.loanAmount}
                                    </h5>
                                </div>
                                <div>
                                    <h5>Loan Tenure :</h5>
                                    <h5>{loanDetails?.homeLoan?.loanTenure}
                                    </h5>
                                </div>
                                <div>
                                    <h5>Property Value :</h5>
                                    <h5>{loanDetails?.loan_details?.propertyValue}</h5>
                                </div>
                            </div>
                        }
                        {   loanDetails.businessLoan &&
                            <div>
                                <div>
                                    <h5>Business Loan Type :</h5>
                                    <h5>
                                        {loanDetails?.businessLoan?.loan_type}
                                    </h5>
                                </div>
                                <div>
                                    <h5>Loan Amount :</h5>
                                    <h5>{loanDetails?.businessLoan?.loan_amount_requested}
                                    </h5>
                                </div>
                                <div>
                                    <h5>Loan Tenure :</h5>
                                    <h5>{loanDetails?.businessLoan?.preferred_tenure}
                                    </h5>
                                </div>
                                <div>
                                    <h5>Loan Purpose :</h5>
                                    <h5>{loanDetails?.businessLoan?.loan_purpose}</h5>
                                </div>
                            </div>
                        }
                        {
                            loanDetails.personalLoan
                        }
                        <h4 className="form-header">Loan Eligibilities and Monthly EMI</h4>
                        <div>
                            <h5>Loan Requested :</h5>
                            <h5>
                                {loanDetails?.loan_details?.loanRequested}
                            </h5>
                        </div>
                        <div>
                            <h5>Eligible Loan Amount :</h5>
                            <h5>{loanDetails?.loan_details?.eligibleLoan}</h5>
                        </div>
                        <div>
                            <h5>Monthly EMI :</h5>
                            <h5>
                                {loanDetails?.loan_details?.monthlyEmi}
                            </h5>
                        </div>
                        <h4 className="form-header">Applicant Personal Details</h4>
                        <div>
                            <h5>Full Name :</h5>
                            <h5>{loanDetails?.personalDetails?.full_name}</h5>
                        </div>
                        <div>
                            <h5>Date of Birth :</h5>
                            <h5>{loanDetails?.personalDetails?.date_of_birth}</h5>
                        </div>
                        <div>
                            <h5>Marital Status :</h5>
                            <h5>{loanDetails?.personalDetails?.marital_status}</h5>
                        </div>
                        <div>
                            <h5>Pan Number :</h5>
                            <h5>{loanDetails?.personalDetails?.pan_number}</h5>
                        </div>
                        <div>
                            <h5>Aadhaar Number :</h5>
                            <h5>{loanDetails?.personalDetails?.aadhaar_number}</h5>
                        </div>
                        <div>
                            <h5>Mobile Number :</h5>
                            <h5>{loanDetails?.personalDetails?.mobile_number}</h5>
                        </div>
                        <div>
                            {
                                loanDetails?.personalDetails?.father_name ? (
                                    <h5>
                                        Father's Name :
                                        {loanDetails?.personalDetails?.father_name}
                                    </h5>
                                ) : ""
                            }
                        </div>
                        <div>
                            {
                                loanDetails?.personalDetails?.mother_name ? (
                                    <h5>
                                        Mother's Name :
                                        {loanDetails?.personalDetails?.mother_name}
                                    </h5>
                                ) : ""
                            }
                        </div>
                        <div>
                            <h5>Address :</h5>
                            <h5>{loanDetails?.personalDetails?.address}</h5>
                        </div>
                        <h4 className="form-header">Applicant Profession Details</h4>
                        <div>
                            <h5>Applicant Profession :</h5>
                            <h5>{
                                loanDetails?.profession?.applicantProfession ? (
                                    loanDetails?.profession?.applicantProfession
                                ) : (
                                    loanDetails?.profession?.salaryData
                                )
                            }</h5>
                        </div>
                        <h4 className="form-header">Applicant Salary / Business Details</h4>
                        {
                            loanDetails?.applicantBusiness ? (
                                <div className="salary-business-container">
                                    <div>
                                        <h5>Company Name :</h5>
                                        <h5>{loanDetails?.applicantBusiness?.firm_name}</h5>
                                    </div>
                                    <div>
                                        <h5>Annual Income :</h5>
                                        <h5>{loanDetails?.applicantBusiness?.annual_income}</h5>
                                    </div>
                                    <div>
                                        <h5>Company / Firm Age :</h5>
                                        <h5>{loanDetails?.applicantBusiness?.firm_age}</h5>
                                    </div>
                                    {
                                        loanDetails?.applicantBusiness?.firm_establishment_date ? (
                                            <div>
                                                <h5>*Firm Establishment Date :</h5>
                                                <h5>{loanDetails?.applicantBusiness?.firm_establishmen}</h5>
                                            </div>
                                        ) : ""
                                    }
                                    {
                                        loanDetails?.applicantBusiness?.firm_address ? (
                                            <div>
                                                <h5>*Firm Address :</h5>
                                                <h5>{loanDetails?.applicantBusiness?.firm_address}</h5>
                                            </div>
                                        ) : ""
                                    }
                                </div>
                            ) : (
                                <div>
                                    <div>
                                        <h5>Employer Name :</h5>
                                        <h5>{loanDetails?.salaryData?.company_name}</h5>
                                    </div>
                                    <div>
                                        <h5>Monthly Salary :</h5>
                                        <h5>{loanDetails?.salaryData?.monthly_salary}</h5>
                                    </div>
                                    <div>
                                        <h5>Payment Mode :</h5>
                                        <h5>{loanDetails?.salaryData?.payment_mode}</h5>
                                    </div>
                                    <div>
                                        <h5>Work Experience :</h5>
                                        <h5>{loanDetails?.salaryData?.work_experience}</h5>
                                    </div>
                                </div>
                            )
                        }
                        <h4 className="form-header">Co-Applicant Details</h4>
                        <div>
                            <h5>Co-Applicant Name :</h5>
                            <h5>{loanDetails?.coApplicant?.co_applicant_name}</h5>
                        </div>
                        <div>
                            <h5>Co-Applicant Date of Birth :</h5>
                            <h5>{loanDetails?.coApplicant?.co_applicant_dob}</h5>
                        </div>
                        <div>
                            <h5>Co-Applicant Relation with Applicant :</h5>
                            <h5>{loanDetails?.coApplicant?.co_applicant_relation}</h5>
                        </div>
                        <div>
                            <h5>Co-Applicant Aadhaar Number :</h5>
                            <h5>{loanDetails?.coApplicant?.co_applicant_aadhaar}</h5>
                        </div>
                        <div>
                            <h5>Co-Applicant Pan Number :</h5>
                            <h5>{loanDetails?.coApplicant?.co_applicant_pan}</h5>
                        </div>
                        <div>
                            <h5>Co-Applicant Mobile Number :</h5>
                            <h5>{loanDetails?.coApplicant?.co_applicant_phone}</h5>
                        </div>
                        <div>
                            <h5>Co-Applicant Address :</h5>
                            <h5>{loanDetails?.coApplicant?.co_applicant_address}</h5>
                        </div>
                    </div>

                    <div className="submit-btn-container">
                        <button onClick={() => navigate("/home_loan_details")}>Edit</button>
                        <button onClick={loanPreviewSubmission} >Submit</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default LoanPreview;