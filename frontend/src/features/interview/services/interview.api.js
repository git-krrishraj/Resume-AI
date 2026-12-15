import axios from "axios";

const api=axios.create({
    baseURL: "http://localhost:3000",
    withCredentials:true
})

export const generateInterviewReport =async ({selfDescription,jobDescription,resume})=>{
    const formData= new FormData()
    formData.append("selfDescription",selfDescription)
    formData.append("jobDescription",jobDescription)
    formData.append("resume",resume)

    const response = await api.post("/api/interview/",formData)

    return response.data
}

export const getInterviewReportById= async (reportId)=>{
    const response = await api.get(`/api/interview/report/${reportId}`)
    return response.data
}


export const getAllInterviewReports= async ()=>{
    const response= await api.get("/api/interview/report/get-all")
    return response.data
}

export const generateResumePdf = async({reportId})=>{
    const response = await api.post(
        `/api/interview/report/pdf/${reportId}`,
        null,
        { responseType: "blob" }
    )
    return response.data
}