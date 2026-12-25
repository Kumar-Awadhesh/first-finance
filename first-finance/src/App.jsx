import { useState } from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './components/home'
import Navbar from './components/navbar'
import PersonalDetails from './components/home_loan/personal_details'
import HomeLoanDetails from './components/home_loan/home_loan_details'
import Profession from './components/home_loan/profession'
import SalaryDetails from './components/home_loan/salary_details'
import BusinessDetails from './components/home_loan/business_details'
import CoApplicantDetails from './components/home_loan/co_applicant_details'
import DocumentUpload from './components/home_loan/document_upload'
import LoanDetails from './components/home_loan/loan_Details'
import LoanPreview from './components/loan_data/loan_preview'
import ApplicantPersonalDetails from './components/personal_loan/applicant_Personal_details'
import FirmDetails from './components/business_loan/firm_details'
import BusinessLoan from './components/business_loan/business_loan'
import PersonaLoan from './components/personal_loan/personal_loan'
import ProgressBar from './components/progress_bar'
import ScrollTop from './context/loan_context'
import './App.css'

function App() {


  return (
    <>
      <Navbar/>
      <ProgressBar/>
      <ScrollTop/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/home_loan_details' element={<HomeLoanDetails/>} />
        <Route path='/loan_details' element={<LoanDetails/>} />
        <Route path='/personal_details' element={<PersonalDetails/>} />
        <Route path='/profession' element={<Profession/>} />
        <Route path='/salary_details' element={<SalaryDetails/>} />
        <Route path='/business_details' element={<BusinessDetails/>} />
        <Route path='/co-applicant_details' element={<CoApplicantDetails/>} />
        <Route path='/document_upload' element={<DocumentUpload/>} />
        <Route path='/loan_preview' element={<LoanPreview/>}/>
        <Route path='/applicant_personal_details' element={<ApplicantPersonalDetails/>} />
        <Route path='/firm_details' element={<FirmDetails/>} />
        <Route path='/business_loan' element={<BusinessLoan/>} />
        <Route path='/personal_loan' element={<PersonaLoan/>} />
      </Routes>
    </>
  )
}

export default App
