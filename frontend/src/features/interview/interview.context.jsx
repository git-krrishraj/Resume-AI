import { createContext } from "react";
import { useState } from "react";

export const InterviewContext = createContext()

export const InterviewContextProvider = ({children})=>{
    const [loading, setLoading] = useState(false)
    const [report, setReport] = useState(null)
    const [allReports, setAllReports] = useState([])
    const [pdfloading, setPdfLoading] = useState(false)

    return <InterviewContext.Provider value={{report,setReport,loading,setLoading,pdfloading,setPdfLoading,allReports,setAllReports}}>
        {children}
    </InterviewContext.Provider>
}