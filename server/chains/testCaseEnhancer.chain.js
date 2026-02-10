import { testCaseEnhanceMentJson } from "../prompts.js";

export const enhanceTheTestCases = async (testCaseJson, llmModel) => {

    let _prompt = testCaseEnhanceMentJson(testCaseJson)

    console.log(_prompt)
    const response = await llmModel.invoke(_prompt);
    let enhancedTestCases = response.content;
    enhancedTestCases = enhancedTestCases.replaceAll('json', '')
    enhancedTestCases = enhancedTestCases.replaceAll('```', '')

    console.log(enhancedTestCases)
    enhancedTestCases = JSON.parse(enhancedTestCases)

    return enhancedTestCases;
}