import fs from "fs"
const sheetFilePath = "files/testCaseScript.csv"

const escapeCsvField = (field) => {
    field = field.replaceAll(",", ' ')
    field = field.replaceAll("\n", ' ')
    return field;
};

export const getAllTestCaseScriptChunkPair = () => {
    let csvContent = fs.readFileSync(sheetFilePath, 'utf-8')
    csvContent = csvContent.split('\n')
    csvContent = csvContent.slice(0)
    let testCaseContent = []
    let testCaseMetaData = []
    csvContent.map((content, idx) => {
        content = content.split(',')
        let tempStr = `Example ${idx + 1} \n`;
        tempStr += `Test Type: ${content[0]} \n`
        tempStr += `Test Description: ${content[1]} \n`
        tempStr += `Java Code: ${content[2]} \n`

        testCaseContent.push(tempStr)
        testCaseMetaData.push({
            type: content[0]
        })
    })


    return { testCaseContent, testCaseMetaData };
}

export const uploadSlicedTestCaseToSheet = (type, value, code) => {
    value = escapeCsvField(value)
    code = escapeCsvField(code)
    try {
        fs.appendFileSync(sheetFilePath, `${type},${value},${code} \n`, 'utf8');
        console.log('Data successfully appended to CSV file.');
    } catch (err) {
        console.error('Error appending to CSV file:', err);
    }
}