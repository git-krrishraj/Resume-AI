import {createBrowserRouter} from "react-router"
import Login from "./features/auth/pages/login"
import Register from "./features/auth/pages/register"
import Protected from "./features/auth/components/Protected"
import Home from "./features/interview/pages/Home"
import Report from "./features/interview/pages/Report"
/**
 * createbrowserrouter needs a routes array 
 */
const mockReport = {
  matchScore: 82,
  techQuestions: [
    { question: "How do you fix unnecessary re-renders?", answer: "Use the Profiler, then memoize.", intention: "Tests React performance knowledge." },
  ],
  behaveQuestions: [
    { question: "Tell me about a time you pushed back on a designer.", answer: "I proposed a lighter alternative.", intention: "Tests collaboration." },
  ],
  skillGaps: [
    { skill: "Automated testing (Jest, RTL)", severity: "high" },
    { skill: "Frontend system design", severity: "medium" },
    { skill: "CI/CD pipelines", severity: "low" },
  ],
  prepPlan: [
    { _id: "1", day: 1, focus: "React internals", tasks: ["Review Fiber", "Practice the Profiler"] },
  ],
};
export const router = createBrowserRouter([
    {
        path:"/",
        element: <Protected><Home/></Protected>
    }, 
    {
        path:"/login",
        element: <Login/>
    },
    {
        path:"/register",
        element:<Register/>
    },
    {
        path:"/interview/:interviewId",
        element:<Protected><Report report={mockReport}/></Protected>
    }
])