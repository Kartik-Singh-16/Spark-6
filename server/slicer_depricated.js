import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { sliceScriptPrompt } from "./prompts.js"
import { GENAI } from "./secret.js";
import fs from "fs"
import { uploadSlicedTestCaseToSheet } from "./sheets.js";

const model = new ChatGoogleGenerativeAI({
    modelName: "gemini-1.5-flash",
    maxOutputTokens: 2048,
    apiKey: GENAI,
    temperature: 1
});

const sliceTestCase = async (testCasePath, scriptPath) => {
    let testCaseContent = fs.readFileSync(testCasePath)
    let scriptContent = fs.readFileSync(scriptPath)

    let _prompt = sliceScriptPrompt(testCaseContent, scriptContent);
    const response = await model.invoke(_prompt);
    let resContent = response.content;
    resContent = resContent.replace('```json', '')
    resContent = resContent.replace('```', '')
    resContent = JSON.parse(resContent)
    resContent.map((content, idx) => {
        uploadSlicedTestCaseToSheet(content.testCaseType, content.testCaseStep, content.testCaseCode)
    })
    console.log(resContent)
}

sliceTestCase("files/dataset/Script.java", "files/dataset/testCase.txt")