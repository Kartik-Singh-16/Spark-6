import { useState } from "react";
import { AlertProvider } from "./context/alertContext";
import { TestCaseProvider } from "./context/testCaseContext";
import DashboardPage from "./pages/Dashboard";
import LandingPage from "./pages/Landing";

function App() {
  const [isSubmited, setIsSubmitted] = useState(true);
  return (
    <div className="w-screen h-screen bg-slate-900 text-white flex">
      <TestCaseProvider>
        <AlertProvider>

          {
            isSubmited ? <DashboardPage /> : <LandingPage setIsSubmitted={setIsSubmitted} />
          }

        </AlertProvider>
      </TestCaseProvider>
    </div>
  );
}

export default App;
