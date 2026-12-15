import { GoogleGenAI } from "@google/genai";
import config from "../config/config.js";
import * as z from "zod";
import { jobDescription, selfDescription } from "./temp.js";
import puppeteer from "puppeteer"

const ai = new GoogleGenAI({ apiKey: config.GEMINI_API_KEY });

const reportJsonSchema = {
    type: "object",
    properties: {
        matchScore: {
            type: "integer",
            description: "Resume match score from 0 to 100."
        },
        techQuestions: {
            type: "array",
            description: "Technical interview questions, suggested answers, and what each question assesses.",
            items: {
                type: "object",
                properties: {
                    question: { type: "string", description: "A short, relevant technical interview question." },
                    answer: { type: "string", description: "A concise suggested answer." },
                    intention: { type: "string", description: "What the interviewer wants to assess." }
                },
                required: ["question", "answer", "intention"]
            }
        },
        behaveQuestions: {
            type: "array",
            description: "Behavioral interview questions, suggested answers, and what each question assesses.",
            items: {
                type: "object",
                properties: {
                    question: { type: "string", description: "A short, relevant behavioral interview question." },
                    answer: { type: "string", description: "A concise suggested answer tailored to the candidate." },
                    intention: { type: "string", description: "What the interviewer wants to assess." }
                },
                required: ["question", "answer", "intention"]
            }
        },
        skillGaps: {
            type: "array",
            description: "Important skills required by the job that are missing or weak in the resume.",
            items: {
                type: "object",
                properties: {
                    skill: { type: "string", description: "The missing or underdeveloped skill." },
                    severity: {
                        type: "string",
                        enum: ["low", "medium", "high"],
                        description: "How important this skill gap is for the job."
                    }
                },
                required: ["skill", "severity"]
            }
        },
        prepPlan: {
            type: "array",
            description: "A day-by-day preparation plan for the interview.",
            items: {
                type: "object",
                properties: {
                    day: { type: "integer", description: "The preparation day number, starting at 1." },
                    focus: { type: "string", description: "The main focus for this preparation day." },
                    tasks: {
                        type: "array",
                        description: "Specific preparation tasks for the day.",
                        items: { type: "string" }
                    }
                },
                required: ["day", "focus", "tasks"]
            }
        },
        jobTitle:{
            type:"string",
            description:"Job title based on the job description"
        }
    },
    required: ["matchScore", "techQuestions", "behaveQuestions", "skillGaps", "prepPlan", "jobTitle"]
}

const resumePdfJsonSchema= {
    type:"object",
    properties: {
        html:{
            type:"string",
            description:"The HTML content of the ideal resume which can be converted to PDF using any library like puppeteer"
        }
    },
    required:["html"]
}

const reportSchema = z.fromJSONSchema(reportJsonSchema)
const resumePdfSchema= z.fromJSONSchema(resumePdfJsonSchema)


export const generateReport = async ({ resumeText, selfDescription, jobDescription }) => {

    const prompt = `Generate an interview report for a candidate with following details : resumeText:${resumeText}
    selfDescription:${selfDescription}
    jobDescription:${jobDescription}
    `
    const interaction = await ai.interactions.create({
        model: "gemini-3.1-flash-lite",
        input: prompt,
        response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: reportJsonSchema
        },
    });

    const reportResult =  reportSchema.parse(JSON.parse(interaction.output_text));
    return reportResult
}


export const generatePdfFromHtml = async (html)=>{
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(html,{
        waitUntil: 'networkidle2'
    })

    const pdfBuffer = await page.pdf({format:"A4"})

    await browser.close()
    {/**So that ram is not wasted we close the browser*/}

    return pdfBuffer
}


export const generateResumePdf = async ({resumeText,selfDescription,jobDescription})=>{
    const prompt = `Generate resume for a candidate with the following details:
                        resumeText:${resumeText}
                        selfDescription:${selfDescription}
                        jobDescription:${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                    `
    const interaction = await ai.interactions.create({
        model: "gemini-3.1-flash-lite",
        input: prompt,
        response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: resumePdfJsonSchema
        },
    });     
    
    const resumePdfResult =  resumePdfSchema.parse(JSON.parse(interaction.output_text));
    const pdfBuffer = await generatePdfFromHtml(resumePdfResult.html)
    return pdfBuffer
}

