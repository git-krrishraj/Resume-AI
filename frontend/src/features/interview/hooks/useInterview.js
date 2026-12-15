import { InterviewContext } from "../interview.context";
import { useContext } from "react";
import {generateInterviewReport,getAllInterviewReports,getInterviewReportById,generateResumePdf} from "../services/interview.api"


export const useInterview = ()=>{
    const context = useContext(InterviewContext)

    if(!context)
    {
        throw new console.error("useInterview must be used inside context provider");
    }

    const {report,setReport,loading,setLoading,allReports,setAllReports,pdfloading,setPdfLoading}=context

    const generateReport=async ({jobDescription,selfDescription,resume})=>{
        setLoading(true)
        try{
            const response=await generateInterviewReport({jobDescription,selfDescription,resume})
            setReport(response.newReport)
            return response.newReport
        }
        catch(err){
            console.log(err)
            throw err
        }
        finally{
            setLoading(false)
        }
    }
    const getReport=async (reportId)=>{
        setLoading(true)
        try{
            const response = await getInterviewReportById(reportId)
            setReport(response.foundReport)
        }
        catch(err){
            console.log(err)
        }
        finally{
            setLoading(false)
        }
    }
    const getAllReports=async ()=>{
        setLoading(true)
        try{
            const response = await getAllInterviewReports()
            setAllReports(response.allReports)
        }
        catch(err)
        {
            console.log(err)
        }
        finally{
            setLoading(false)
        }
    }
    const getResumePdf= async (reportId)=>{
        setPdfLoading(true)
        try{
            const response = await generateResumePdf({reportId})
            const url=window.URL.createObjectURL(response)
            const link = document.createElement("a")
            link.href=url
            link.setAttribute("download",`resume.${reportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.setTimeout(() => window.URL.revokeObjectURL(url), 1000)
        }
        catch(err){
            console.log(err)
        }
        finally{
            setPdfLoading(false)
        }
    }
    return {loading,pdfloading,report,allReports,generateReport,getAllReports,getReport,getResumePdf}
}