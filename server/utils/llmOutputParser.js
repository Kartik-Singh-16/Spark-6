function filterContent(str) {
    // Regular expression to match the content inside triple backticks
    const regex = /```[\s\S]*?```/g;

    // Find all matches
    const matches = str.match(regex);

    console.log(matches)

    if (matches && matches.length == 1) {
        return matches[0];
    }

    return str;
}

export const ParseCode = (result, lang) => {
    let resContent = result.content;

    // resContent = filterContent(resContent);
    let tokenUsage = result.usage_metadata?.total_tokens;
    console.log('Token used: ' + tokenUsage)
    resContent = resContent.replaceAll('```' + lang, '')
    resContent = resContent.replaceAll('```', '')

    resContent = resContent.trim()

    return resContent;
}