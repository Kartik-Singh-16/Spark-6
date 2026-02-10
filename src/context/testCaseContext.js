import { createContext, useState } from "react";

export const TestCases = createContext();

export const TestCaseProvider = ({ children }) => {
    const [testCaseSteps, setTestCaseSteps] = useState([]);

    const addNewTestStep = (index) => {

    }

    return <TestCases.Provider value={{ testCaseSteps, setTestCaseSteps, addNewTestStep }} >
        {children}
    </TestCases.Provider>
}