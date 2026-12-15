import { useState } from "react";
import "../styles/report.scss";
import { useInterview } from "../hooks/useInterview";
import { useParams } from "react-router";
import { useEffect } from "react";
const SECTIONS = [
  { id: "tech", label: "Technical questions" },
  { id: "behave", label: "Behaviour questions" },
  { id: "roadmap", label: "Roadmap" },
];
const QuestionList = ({ items }) => (
  <ul className="interview__list">
    {items.map((item, i) => (
      <li key={i}>
        <details className="interview__q">
          <summary>{item.question}</summary>
          <div className="interview__q-body">
            <p className="interview__q-label">Suggested answer</p>
            <p>{item.answer}</p>
            <p className="interview__q-label">What they are assessing</p>
            <p>{item.intention}</p>
          </div>
        </details>
      </li>
    ))}
  </ul>
);

const Roadmap = ({ plan }) => (
  <ol className="interview__roadmap">
    {plan.map((step) => (
      <li key={step._id || step.day} className="interview__step">
        <span className="interview__day">Day {step.day}</span>
        <h3>{step.focus}</h3>
        <ul>
          {step.tasks.map((task, i) => (
            <li key={i}>{task}</li>
          ))}
        </ul>
      </li>
    ))}
  </ol>
);

const Interview = () => {
  const {interviewId} = useParams()
  const {report,getReport,loading,getResumePdf,pdfloading}=useInterview()
  const [active, setActive] = useState("tech");

  useEffect(() => {
    getReport(interviewId)
  }, [interviewId])
  
  if(loading)
  {
    return(
      <main className="interview interview--empty">
        <p>Loading...</p>
      </main>
    )
  }
  if(pdfloading)
  {
    return(
      <main className="interview interview--empty">
        <p>Generating your Resume PDF...</p>
      </main>
    )
  } 
  if (!report) {
    return (
      <main className="interview interview--empty">
        <p>No report yet. Upload a resume to generate one.</p>
      </main>
    );
  }

  const { matchScore, techQuestions, behaveQuestions, skillGaps, prepPlan } = report;

  const current = SECTIONS.find((s) => s.id === active);
  const counts = {
    tech: techQuestions.length,
    behave: behaveQuestions.length,
    roadmap: prepPlan.length,
  };

  return (
    <main className="interview">
      {/* Left: score + section nav */}
      <aside className="interview__nav">
        <div className="interview__score" style={{ "--score": matchScore }}>
          <span>{matchScore}%</span>
        </div>
        <p className="interview__score-text">Resume match</p>

        <nav aria-label="Report sections">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              type="button"
              className={`interview__nav-btn ${active === section.id ? "is-active" : ""}`}
              aria-current={active === section.id ? "page" : undefined}
              onClick={() => setActive(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>
        <button onClick={()=>{getResumePdf(report._id)}}className="download-btn">Download AI Resume</button>
      </aside>

      {/* Center: main data */}
      <section className="interview__main">
        <header className="interview__header">
          <h1>{current.label}</h1>
          <span>
            {counts[active]} {active === "roadmap" ? "days" : "questions"}
          </span>
        </header>

        {active === "tech" && <QuestionList items={techQuestions} />}
        {active === "behave" && <QuestionList items={behaveQuestions} />}
        {active === "roadmap" && <Roadmap plan={prepPlan} />}
      </section>

      {/* Right: skill gaps */}
      <aside className="interview__gaps">
        <h2>Skill gaps</h2>
        <ul>
          {skillGaps.map((gap, i) => (
            <li key={i} className="interview__gap">
              <p>{gap.skill}</p>
              <span className={`interview__chip interview__chip--${gap.severity}`}>
                {gap.severity} priority
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </main>
  );
};

export default Interview;