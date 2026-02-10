import { filterGeneratorPrompt } from "../prompts/newScriptGenPrompts.js";
import { ParseCode } from "../utils/llmOutputParser.js";

const handleParameter = async (result) => {
    // Role of this function is that, A function will be passed to it, and then it will be used to 
}

export const filterCodeGen = async (model, functionList, testCase, basePath) => {
    let result = ``;
    if (basePath == undefined || basePath == "") {
        result += '// Before applying filter, provide navigation'
    }
    else {
        let filterList = functionList.filter((functionObj) => {
            return (functionObj.elementType == "GlobalFilters")
        })
        console.log(filterList);


        let _prompt = filterGeneratorPrompt(basePath, filterList, testCase)
        let response = await model.invoke(_prompt);
        result = ParseCode(response, "java")
    }

    return result;

}