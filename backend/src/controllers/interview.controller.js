import { PDFParse } from "pdf-parse";
import { generateReport , generateResumePdf } from "../services/ai.service.js";
import { reportModel } from "../models/report.model.js";


export const makeReport=async (req,res)=>{
    try{
    const resumeFile = req.file //multer stores the pdf in ram which can be accessed by req.file
    const parser = new PDFParse({ data: Uint8Array.from(req.file.buffer) });
    const result = await parser.getText();
    const resumeText = result.text;
    //req.file contains metadata about pdf, req.file.buffer actually contains the metadata about pdf, whereas req.file.buffer contains the actual file data sitting in memory
    const {selfDescription,jobDescription}=req.body

    const reportByAI = await generateReport({resumeText,selfDescription,jobDescription})
    const newReport= await reportModel.create({
        resumeText,
        selfDescription,
        jobDescription,
        user:req.user.id,
        ...reportByAI
    })
    res.status(201).json({
        message:"interview report generated successfully",
        newReport
    })
    }
    catch(err)
    {
        res.status(500).json({ message: "Failed to generate report", error: err.message });
    }
    //if we put success message outside try catch block, that message will sstill be sent in case of an error
}


export const getReportById= async(req,res)=>{
    const {reportId}=req.params

    const foundReport=await reportModel.findOne({_id:reportId,user:req.user.id})

    if(!foundReport)
    {
        return res.status(404).json({
            message:"Interview report not found"
        })
    }

    res.status(200).json({
        message:"Report fetched successfully",
        foundReport
    })
}

export const getAllReports= async(req,res)=>{
    const allReports=await reportModel.find({user:req.user.id})
    .sort({createdAt:-1})
    .select("jobTitle")

    res.status(200).json({
        message:"All reports fetched successfully",
        allReports
    })
}


export const generateResumePdfController = async(req,res)=>{
    const {reportId}=req.params

    const foundReport=await reportModel.findOne({_id:reportId,user:req.user.id})

    if(!foundReport)
    {
        return res.status(404).json({
            message:"Interview report not found"
        })
    }

    const {resumeText,selfDescription,jobDescription}=foundReport

    const pdfBuffer=await generateResumePdf({resumeText,selfDescription,jobDescription})

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${reportId}.pdf`,
    })
    
    res.send(pdfBuffer)
}