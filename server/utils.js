export const extractDataPropertiesFile = (generatedCode) => {
    const regex = /data\.get\("([^"]+)"\)/g;
    let matches;
    let dataPropertiesFile = '';

    while ((matches = regex.exec(generatedCode)) !== null) {
        // names.push(matches[1]);
        dataPropertiesFile += `${matches[1]}="" \n`;
    }

    return dataPropertiesFile;
}