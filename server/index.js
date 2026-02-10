import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatOllama } from "@langchain/ollama";
import { GENAI } from "./secret.js";
import { exampleCase, generateCodePromp, generateCodePrompStepWise } from "./prompts.js";
import express from "express"
import cors from 'cors';
import { extractDataPropertiesFile } from "./utils.js";
import { enhanceTheTestCases } from "./chains/testCaseEnhancer.chain.js";
import generateCode from "./chains/codeGenerator.chain.js";
import { ParseCode } from "./utils/llmOutputParser.js";
import "dotenv/config";
import { getChatModel } from "./llm-provider.js";

const app = express();
app.use(express.json());

const allowedOrigins = ['http://localhost:3000'];

const corsOptions = {
    origin: (origin, callback) => {
        if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    }
};

app.use(cors(corsOptions));

// const model = new ChatGoogleGenerativeAI({
//     modelName: "gemini-1.5-flash",
//     maxOutputTokens: 4096,
//     apiKey: GENAI,
//     temperature: 0.2
// });

const model = getChatModel();


// const model = new ChatOllama({
//     model: "llama3.2:1b",  // Default value.
// });


app.post('/', async (req, res) => {
    const { testCase } = req.body;

    if (testCase == undefined) {
        res.status(500).json({ status: "Error", message: "Test case is not present" })
        return;
    }

    let generatedCode = await generateCode(testCase, model)

    const _prompt = generateCodePrompStepWise(generatedCode);
    const response = await model.invoke(_prompt);

    let resContent = ParseCode(response, 'java')
    let dataProperty = extractDataPropertiesFile(resContent)
    res.status(200).json({ status: "success", data: resContent, dataProperty: dataProperty })
})

app.post('/refineTestCase', async (req, res) => {
    const { testCase } = req.body;

    let enhancedtestCaseJson = await enhanceTheTestCases(testCase, model)

    res.status(200).json({ status: "success", data: enhancedtestCaseJson })
})


let port = 3001;
app.listen(port, () => {
    console.log(`App is listening on ${port}`)
})