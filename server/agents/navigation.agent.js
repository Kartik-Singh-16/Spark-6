import { matchItemInList, toCamelCase } from "../utils/codeGenUtils.js"
import fs from "fs"


export const autoCorrectNavigation = async (model, workspaceName, pageGroupName, pageName, viewName) => {

    if (viewName == "") {
        viewName = pageName
        pageName = pageGroupName
        pageGroupName = ""
    }

    workspaceName = toCamelCase(workspaceName)
    pageGroupName = toCamelCase(pageGroupName)
    pageName = toCamelCase(pageName)
    viewName = toCamelCase(viewName)

    let navigationJson = fs.readFileSync("./files/repoFunctions.json", "utf-8")
    navigationJson = JSON.parse(navigationJson)


    let workSpaceNames = Object.keys(navigationJson)

    if (!workSpaceNames.includes(workspaceName)) {
        let matchPercentageTemp = await matchItemInList(model, workspaceName, workSpaceNames)
        workspaceName = matchPercentageTemp
    }

    if (pageGroupName != "") {
        let pageGroupNames = Object.keys(navigationJson[workspaceName])

        if (!pageGroupNames.includes(pageGroupName)) {
            let matchPercentageTemp = await matchItemInList(model, pageGroupName, pageGroupNames)
            pageGroupName = matchPercentageTemp
        }
    }

    let selector = navigationJson[workspaceName][pageGroupName]
    if (pageGroupName == "") {
        selector = navigationJson[workspaceName]
    }

    let pageNames = Object.keys(selector)
    if (!pageNames.includes(pageName)) {
        let matchPercentageTemp = await matchItemInList(model, pageName, pageNames)
        pageName = matchPercentageTemp
    }

    if (pageGroupName == "") {
        selector = navigationJson[workspaceName][pageName]
    }
    else {
        selector = navigationJson[workspaceName][pageGroupName][pageName]
    }


    let viewNames = Object.keys(selector)
    if (!viewNames.includes(viewName)) {
        let matchPercentageTemp = await matchItemInList(model, viewName, viewNames)
        viewName = matchPercentageTemp
    }


    let methodsAvailable;
    if (pageGroupName == "") {
        methodsAvailable = navigationJson[workspaceName][pageName][viewName]
    }
    else {
        methodsAvailable = navigationJson[workspaceName][pageGroupName][pageName][viewName]
    }


    return {
        workspaceName, pageGroupName, pageName, viewName, methodsAvailable
    }
}

export const navigationCodeGen = (workspaceName, pageGroupName, pageName, viewName) => {
    let result = ``;
    if (pageGroupName == "") {
        result += `o9.ui.pmm.${workspaceName}.openWorkSpace();
o9.ui.pmm.${workspaceName}.${pageName}.openPage();
o9.ui.pmm.${workspaceName}.${pageName}.${viewName}.openView();
        `;
    }
    else {
        result += `o9.ui.pmm.${workspaceName}.openWorkSpace();
o9.ui.pmm.${workspaceName}.${pageGroupName}.expandPageGroup();
o9.ui.pmm.${workspaceName}.${pageGroupName}.${pageName}.openPage();
o9.ui.pmm.${workspaceName}.${pageGroupName}.${pageName}.${viewName}.openView();
`
    }
    return result;
}