import React from 'react'
import "../styles/home.scss"
const Home = () => {
  return (
    <div className='home'>
        <div className="input-groups">
            <div className="left">
                <h3>Job Description</h3>
                <textarea name="jobDescription" id="jobDescription" placeholder='Tell us about the job role'></textarea>
            </div>
            <div className="right">
                <label htmlFor="resume" className="upload-resume-button">Upload Resume</label>
                <input type="file" name="resume" id="resume" accept='.pdf' hidden />
                <h4>Self Description</h4>
                <textarea name="selfDescription" id="selfDescription" placeholder='Tell us a little about yourself'></textarea>
            </div>
        </div>
    </div>
  )
}

export default Home