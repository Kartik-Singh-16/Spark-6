import { promises as fs } from 'fs';
import path from "path";

let resObject = {}

async function extractMatchingVariables(fileContent) {
    // const regex = /public\s+UIWebElements\.(\w+)\s+(\w+)\s*\(\)/g;
    const regex = /public\s+UIWebElements\.(\w+)\s+(\w+)\s*\(\)\s*{\s*element\.xpath\s*=\s*"[^"]*";\s*element\.label\s*=\s*"([^"]*)";/g;

    let matches;
    const results = [];

    while ((matches = regex.exec(fileContent)) !== null) {
        const elementType = matches[1];
        const functionName = matches[2];
        const label = matches[3];

        results.push({ elementType, functionName, label });
    }

    return results;
}

async function getNavigationLinks(filePath) {
    // const regex = /files\\PmmWorkspaces\\(\w+)\\(?:PageGroup\\)?(\w+)\\Pages\\(\w+)\\Views\\(\w+)/i;
    const regex = /files\\PmmWorkspaces\\(\w+)\\(?:PageGroup\\(\w+)\\)?Pages\\(\w+)\\Views\\(\w+)/i;

    const match = regex.exec(filePath);
    if (!match) {
        console.error('Invalid file path format', filePath);
        let workspaceName = '';
        let pageGroupName = '';
        let pageName = '';
        let viewName = '';
        return {
            workspaceName,
            pageGroupName,
            pageName,
            viewName
        };
    }

    let [_, workspace, pageGroup, page, view] = match;

    view = view.replace("ViewObjects", "")
    view = view.replace("View", "")

    const workspaceName = toCamelCase(workspace);
    const pageGroupName = pageGroup ? toCamelCase(pageGroup) : '';
    const pageName = toCamelCase(page);
    const viewName = toCamelCase(view);

    return {
        workspaceName,
        pageGroupName,
        pageName,
        viewName
    };
}

function toCamelCase(str) {
    return str.charAt(0).toLowerCase() + str.slice(1);
}

async function findFilesInFolderWithoutSubfolders(folderPath) {
    let items = await fs.readdir(folderPath, { withFileTypes: true });

    let subfolders = [];
    let files = [];

    items.forEach(item => {
        if (item.isDirectory()) {
            subfolders.push(item.name);
        } else {
            files.push(item.name);
        }
    });

    if (subfolders.length === 0) {
        // No subfolders, process the files
        await Promise.all(files.map(async (file) => {
            let filePath = path.join(folderPath, file);
            let fileContent = await fs.readFile(filePath, "utf-8");

            let extractedVariables = await extractMatchingVariables(fileContent);
            const { workspaceName, pageGroupName, pageName, viewName } = await getNavigationLinks(filePath);

            if (workspaceName == '') {
                return;
            }

            if (!resObject.hasOwnProperty(workspaceName)) {
                resObject[workspaceName] = {};
            }

            if (pageGroupName) {
                if (!resObject[workspaceName].hasOwnProperty(pageGroupName)) {
                    resObject[workspaceName][pageGroupName] = {};
                }

                if (!resObject[workspaceName][pageGroupName].hasOwnProperty(pageName)) {
                    resObject[workspaceName][pageGroupName][pageName] = {};
                }

                if (resObject[workspaceName][pageGroupName][pageName].hasOwnProperty(viewName)) {
                    resObject[workspaceName][pageGroupName][pageName][viewName] = [...resObject[workspaceName][pageGroupName][pageName][viewName], ...extractedVariables]
                } else {
                    resObject[workspaceName][pageGroupName][pageName][viewName] = extractedVariables;
                }
            } else {
                if (!resObject[workspaceName].hasOwnProperty(pageName)) {
                    resObject[workspaceName][pageName] = {};
                }

                resObject[workspaceName][pageName][viewName] = extractedVariables;
            }
        }));
    } else {
        // Recursively search in subfolders
        await Promise.all(subfolders.map(async (subfolder) => {
            await findFilesInFolderWithoutSubfolders(path.join(folderPath, subfolder));
        }));
    }
}

// Replace 'your_folder_path_here' with the actual path to the folder you want to search
const folderPath = 'files/PmmWorkspaces';
let jsonFilePath = 'files/repoFunctions.json'
const runCommand = async () => {
    // console.log('start')
    await findFilesInFolderWithoutSubfolders(folderPath);
    // console.log('end', resObject)
    fs.writeFile(jsonFilePath, JSON.stringify(resObject, null, 2))
}


runCommand()