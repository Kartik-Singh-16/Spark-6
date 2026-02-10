import { filterGeneratorPrompt, widgetGeneratePrompt } from "../prompts/newScriptGenPrompts.js";
import levenshtein from 'fast-levenshtein';
import fs from "fs"
import { ParseCode } from "./llmOutputParser.js";


async function findClosestMatch(target, list) {
    let closestMatch = null;
    let shortestDistance = Infinity;

    list.forEach(item => {
        const distance = levenshtein.get(target, item);
        if (distance < shortestDistance) {
            shortestDistance = distance;
            closestMatch = item;
        }
    });

    return closestMatch;
}

export async function matchItemInList(model, item, list) {

    let closestMatch = await findClosestMatch(item, list)
    return closestMatch;

    // let _prompt = `
    //     You are a AI bot, you are provided with an item and a list.
    //     Due to some mistyping, the item can not be directly found in list, so your job is to find the most similar matching item in list and return it.

    //     Note: Your output will be directly used in further code generation, so just return the matched item itself.

    //     Algorithm:

    //     First Go through all the elements in the list, and store a matching %
    //     return item with highest matching percentage.

    //     - Prioritise words with same number of letters

    //     Item: ${item}

    //     List: ${list.map((listItem) => {
    //     return `${listItem}, `
    // })
    //     }
    // `

    // let response = await model.invoke(_prompt);
    // response = response.content;
    // response = response.replaceAll(" ", "")
    // response = response.replaceAll("\n", "")
    // return response;
}

export function toCamelCase(str) {
    if (str != undefined && str.length == 0) return "";
    return str.charAt(0).toLowerCase() + str.slice(1);
}

export const widgetCodeGen = async (model, testCase, widgetType, widgetList, basePath, generatedCodeResult) => {
    let result = ``;

    if (basePath == undefined || basePath == "") {
        result += '// Before doing operation on widget, please provide navigation'
    }
    else {
        let widgetListFiltered = widgetList.filter((widgetObj) => {
            return (widgetObj.elementType.toLowerCase() == widgetType.toLowerCase())
        })

        console.log(widgetListFiltered);
        let widgetMethodJson = fs.readFileSync("./files/o9SAFMethods.json", "utf-8")
        widgetMethodJson = JSON.parse(widgetMethodJson)

        let methodsForWidget = widgetMethodJson[widgetType.toLowerCase()]
        console.log(methodsForWidget);

        let _prompt = widgetGeneratePrompt(basePath, widgetListFiltered, methodsForWidget, testCase, generatedCodeResult)
        console.log(_prompt)
        let response = await model.invoke(_prompt);
        let resContent = ParseCode(response, 'java')

        result = resContent;
    }
    return result;
}

export const validationCodeGen = (model, testCase) => {

}

export const utilityCodeGen = (model, testCase) => {

}