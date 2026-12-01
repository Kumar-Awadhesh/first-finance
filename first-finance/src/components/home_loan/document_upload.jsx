import { useState } from "react";
import { useNavigate } from "react-router-dom";


const DocumentUpload = () => {
    const [document, setDocument] = useState(()=> {
        const uploaded_document = sessionStorage.getItem("uploaded_document");
        return uploaded_document ? JSON.parse(uploaded_document) : {
            identity_proof: "", salary_proof: "", business_proof: "", property_document: "",
            consent: "" 
        }
    })
    const navigate = useNavigate();


    const documentSubmission = (data, value) => {
        setDocument(prev=> ({...prev, [data]: value}))
    }


    const documentUpload = () => {
        sessionStorage.setItem("document_upload", JSON.stringify(document));
        // navigate("#")
        alert("submitted")
    }



    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Document Upload</h3>
                    <div className="front-container">
                        <div>
                            <h5>Identity & Address Proof :</h5>
                            <p><input type="file" placeholder="" accept="image/*" onChange={(e) => documentSubmission("identity_proof", e.target.files[0])} />
                                <p>Aadhaar Card and Pan card</p>
                            </p>
                        </div>
                        <div>
                            <h5>Income Proof (Salaried) :</h5>
                            <p><input type="file" placeholder="" accept="image/*" onChange={(e) => documentSubmission("salary_proof", e.target.files[0])} />
                                <p>Last 3 month'salary slip / Last 6 months bank statement</p>
                            </p>
                        </div>
                        <div>
                            <h5>Income Proof (Business) :</h5>
                            <p><input type="file" placeholder="" accept="image/*" onChange={(e) => documentSubmission("business_proof", e.target.files[0])} />
                                <p>Last 2 years ITR with computation / Last 6–12 months' business bank statement, GST registration/business proof.</p>
                            </p>
                        </div>
                        <div>
                            <h5>Property Document :</h5>
                            <p><input type="file" placeholder="" accept="image/*" onChange={(e) => documentSubmission("property_document", e.target.files[0])} />
                                <p>Agreement / Property Ownership document</p>
                            </p>
                        </div>
                        <div>
                            <h5>Consent :</h5>
                            <p><input type="checkbox" placeholder="" value={document.consent} onChange={(e) => documentSubmission("consent", e.target.value)} />
                                <p>Consent to provide aadhaar details and credit bureau information</p>    
                            </p>
                        </div>
                        
                    </div>

                    <div className="submit-btn-container"><button onClick={documentUpload}>Save & Preview</button></div>
                </div>
            </main>
        </>
    )
}

export default DocumentUpload;