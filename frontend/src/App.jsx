import { useState } from 'react'
import { RouterProvider } from 'react-router'
import {router} from './app.routes.jsx'
import { AuthProvider } from './features/auth/services/auth.context.jsx'
import { InterviewContextProvider } from './features/interview/interview.context.jsx'
function App() {
  return (
    <>
      {/**
      RouterProvider connects your router to the React app. It renders the route that matches the current URL and enables navigation between routes.
       */}
      <AuthProvider>
        <InterviewContextProvider>
            <RouterProvider router={router}/>
        </InterviewContextProvider>
      </AuthProvider>
    </>
  )
}

export default App
