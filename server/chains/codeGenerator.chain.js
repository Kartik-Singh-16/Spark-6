import { filterCodeGen } from "../agents/filter.agent.js";
import { autoCorrectNavigation, navigationCodeGen } from "../agents/navigation.agent.js";
import { typeIdentifierPrompt } from "../prompts/newScriptGenPrompts.js";
import { widgetCodeGen } from "../utils/codeGenUtils.js";
import { ParseCode } from "../utils/llmOutputParser.js";

export const generateCode = async (testCaseSteps, model, memorySaver) => {

    let workspaceName = ''
    let pageGroupName = ''
    let pageName = ''
    let viewName = ''
    let basePath = ''
    let methodsAvailable;

    let generatedCodeResult = '';

    const getBasePath = () => {
        let folderPath = 'pmm';
        return `09.ui.${folderPath}.${workspaceName}${pageGroupName && ('.' + pageGroupName)}.${pageName}.${viewName}`
    }

    for (const testCase of testCaseSteps) {
        let testCaseDescription = testCase.description;

        let _typeIdentifierPrompt = typeIdentifierPrompt(testCaseDescription);
        const response = await model.invoke(_typeIdentifierPrompt);

        let typeIdentifierResContent = ParseCode(response, "json")

        typeIdentifierResContent = JSON.parse(typeIdentifierResContent);
        console.log(typeIdentifierResContent);
        if (typeIdentifierResContent.testCaseType == "Navigation") {
            ({ workspaceName, pageGroupName, pageName, viewName } = typeIdentifierResContent.metadata);

            ({ workspaceName, pageGroupName, pageName, viewName, methodsAvailable } = await autoCorrectNavigation(model, workspaceName, pageGroupName, pageName, viewName));

    
            basePath = getBasePath();
            generatedCodeResult += navigationCodeGen(workspaceName, pageGroupName, pageName, viewName);

        } else if (typeIdentifierResContent.testCaseType == "Filter") {
            let _result = (await filterCodeGen(model, methodsAvailable, testCase, basePath));
            generatedCodeResult += _result;

        } else if (typeIdentifierResContent.testCaseType == "Widget") {
            let { widgetType } = typeIdentifierResContent.metadata;
            let _result = (await widgetCodeGen(model, testCase, widgetType, methodsAvailable, basePath, generatedCodeResult))
            generatedCodeResult += _result;
        }
        else if (typeIdentifierResContent.testCaseType == "NotRelated") {

        }
    }

    return generatedCodeResult;

}

export default generateCode;