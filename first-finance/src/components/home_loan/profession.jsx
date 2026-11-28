import { useState } from "react";
import { useNavigate } from "react-router-dom";


const Profession = () => {
    const [profession, setProfession] = useState(null);
    const navigate = useNavigate();


    const professionSubmission = () => {
        const old_profession = JSON.parse(localStorage.getItem("first_finance_profession")) || [];
        const new_profession = [...old_profession, profession];
        localStorage.setItem("first_finance_profession", JSON.stringify(new_profession));
        if(profession === "Salaried"){
            navigate("/salary_details")
        }
        else if(profession === "Self Employed / Business"){
            navigate("/business_details")
        }
    }


    return (
        <>
            <main className="loan-container">
                <div className="form-container">
                    <h3 className="form-header">Professional Details</h3>
                    <div className="front-container">
                        <div>
                            <h5>Profession :</h5>
                            <select className="select-options" onChange={(e)=> setProfession(e.target.value)}>
                                <option value="">Select</option>
                                <option value="Salaried">Salaried</option>
                                <option value="Self Employed / Business">Self Employed / Business</option>
                            </select>
                        </div>
                    </div>

                    <div className="submit-btn-container"><button onClick={professionSubmission} >Save & Next</button></div>
                </div>
            </main>
        </>
    )
}

export default Profession;