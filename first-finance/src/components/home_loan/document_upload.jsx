import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LoanContext } from "../../context/loan_context";


const DocumentUpload = () => {
    const [document, setDocument] = useState(() => {
        const uploaded_document = sessionStorage.getItem("uploaded_document");
        return uploaded_document ? JSON.parse(uploaded_document) : {
            identity_proof: "", salary_proof: "", business_proof: "", property_document: "",
        }
    })
    const [checkBox, setCheckBox] = useState(false);
    const navigate = useNavigate();
    const {loanDetails, setLoanDetails, progressBar, setProgressBar, loanSection, setLoanSection, personalDetailsBar, setPersonalDetailsBar,
            loanDetailsBar, setLoanDetailsBar, professionSection, setProfessionSection, incomeDetails, setIncomeDetails,
            coApplicantDetails, setCoApplicantDetails, documentSection, setDocumenteSection, previewBar, setPreviewBar} = useContext(LoanContext);


    const documentSubmission = (data, value) => {
        if (value instanceof File) {
            if (value.size > 0.5 * 1024 * 1024) {
                alert("File size is too big!")
                return;
            }

            const reader = new FileReader();
            reader.onload = () => {
                setDocument(prev => ({
                    ...prev, [data]: {
                        name: value.name,
                        type: value.type,
                        fileUrl: reader.result
                    }
                }))
            }
            reader.readAsDataURL(value);
            return;
        }
    }


    const documentUpload = () => {
        if (document.business_proof === "" || document.identity_proof === "" || document.property_document === ""
            || document.salary_proof === ""
        ) {
            alert("All supporting document must be uploaded!")
            return;
        }

        try {
            sessionStorage.setItem("uploaded_document", JSON.stringify(document));
            setLoanDetails(prev=> ({...prev, document}))
            setDocumenteSection(true);
            navigate("/loan_preview")
        } catch (error) {
            console.log("Document Submission error", error)
        }
    }


    useEffect(()=> {
        setProgressBar(true)
    },[])



    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Document Upload</h3>
                    <p className="alert-msg">* Upload all mandatory documents in pdf/jpg file format. <br />
                        File size should not exceed 500kb! <br />
                        * Mark with (*) are mandatory to fill !
                    </p>
                    <div className="front-container">
                        <div>
                            <h5>*Identity & Address Proof :</h5>
                            <b><input type="file" placeholder="" accept="image/*,.pdf" onChange={(e) => documentSubmission("identity_proof", e.target.files[0])} />
                                <p>*Aadhaar Card and Pan card</p>
                            </b>
                        </div>
                        <div>
                            <h5>*Income Proof (Salaried) :</h5>
                            <b><input type="file" placeholder="" accept="image/*,.pdf" onChange={(e) => documentSubmission("salary_proof", e.target.files[0])} />
                                <p>Last 3 month'salary slip / Last 6 months bank statement</p>
                            </b>
                        </div>
                        <div>
                            <h5>*Income Proof (Business) :</h5>
                            <b><input type="file" placeholder="" accept="image/*,.pdf" onChange={(e) => documentSubmission("business_proof", e.target.files[0])} />
                                <p>Last 2 years ITR with computation / Last 6–12 months' business bank statement, GST registration/business proof.</p>
                            </b>
                        </div>
                        <div>
                            <h5>*Property Document :</h5>
                            <b><input type="file" placeholder="" accept="image/*,.pdf" onChange={(e) => documentSubmission("property_document", e.target.files[0])} />
                                <p>Agreement / Property Ownership document</p>
                            </b>
                        </div>
                    </div>
                    <div className="consent-container">
                        <b>*<input type="checkbox" checked={checkBox} onChange={(e)=> setCheckBox(e.target.checked)} />
                            <p>I consent to provide aadhaar details and credit bureau information to first finance.</p>
                        </b>
                    </div>

                    <div className="submit-btn-container">
                        <button onClick={()=> navigate("/co-applicant_details")}>Back</button>
                        <button onClick={documentUpload} disabled={!checkBox}>Save & Preview</button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default DocumentUpload;