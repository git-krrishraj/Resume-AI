import { useState, useRef, useEffect } from 'react'
import { useInterview } from '../hooks/useInterview'
import {useNavigate} from 'react-router'
import "../styles/home.scss"
const Home = () => {
    const {loading,generateReport,allReports,getAllReports}=useInterview()
    const [selfDescription, setselfDescription] = useState("")
    const [jobDescription, setjobDescription] = useState("")
    const [error, setError] = useState("")
    const resumeInputRef=useRef()
    const navigate = useNavigate()
    useEffect(() => {
      getAllReports()
    }, [])

    const handleSubmit = async ()=>{
        setError("")
        const resume=resumeInputRef.current?.files?.[0]

        if(!resume){
            setError("Please upload a PDF resume.")
            return
        }

        try{
            const report = await generateReport({selfDescription,jobDescription,resume})

            if(!report?._id){
                throw new Error("The generated report did not include an ID.")
            }

            navigate(`/interview/${report._id}`)
        }catch(error){
            setError(error.response?.data?.message || error.message || "Unable to generate the report.")
        }
    }
  return (
    <div className='home'>
        <div className="input-groups">
            <div className="left">
                <h3>Job Description</h3>
                <textarea name="jobDescription" id="jobDescription" placeholder='Tell us about the job role'
                onChange={(e)=>{
                    setjobDescription(e.target.value)
                }}></textarea>
            </div>
            <div className="right">
                <label htmlFor="resume" className="upload-resume-button">Upload Resume</label>
                <input ref={resumeInputRef} type="file" name="resume" id="resume" accept='.pdf' hidden />
                <h4>Self Description</h4>
                <textarea name="selfDescription" id="selfDescription" placeholder='Tell us a little about yourself' 
                onChange={(e)=>{
                    setselfDescription(e.target.value)
                }}></textarea>
            </div>
            <div className="bottom">
                {error && <p role="alert">{error}</p>}
                <button disabled={loading} type="button" onClick={handleSubmit}>{loading?"Generating...":"Generate Report"}</button>
            </div>
        </div>
        {allReports.length>0 && (
            <div className='previous-reports'>
                <h2>Recent Reports</h2>
                <div className='previous-reports-list'>
                        {allReports.map((report)=>{
                           return  <p key={report._id} onClick={()=>{
                            navigate(`/interview/${report._id}`)
                           }}>{report.jobTitle}</p>
                        })}
                </div>
            </div>
        )}
    </div>
  )
}

export default Home