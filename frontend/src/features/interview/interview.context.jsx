import { createContext } from "react";
import { useState } from "react";

export const InterviewContext = createContext()

export const InterviewContextProvider = ({children})=>{
    const [loading, setLoading] = useState(false)
    const [report, setReport] = useState(null)
    const [allReports, setAllReports] = useState([])

    return <InterviewContext.Provider value={{report,setReport,loading,setLoading,allReports,setAllReports}}>
        {children}
    </InterviewContext.Provider>
}