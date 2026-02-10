import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { TextLoader } from "langchain/document_loaders/fs/text";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";
import { GENAI } from "./secret.js";
import { getAllTestCaseScriptChunkPair } from "./sheets.js";


const loader = new TextLoader("files/docsIndex.txt");
const testCaseLoader = new TextLoader

const javaDocsEmbedding = new GoogleGenerativeAIEmbeddings({
    model: "text-embedding-004", // 768 dimensions
    taskType: TaskType.RETRIEVAL_DOCUMENT,
    title: "Java Docs Function List",
    apiKey: GENAI,
});

const safScriptEmbedding = new GoogleGenerativeAIEmbeddings({
    model: "text-embedding-004",
    taskType: TaskType.RETRIEVAL_DOCUMENT,
    title: "SAF Script with Test Case",
    apiKey: GENAI
})


export const loadInVector = async () => {
    const docs = await loader.load();

    const textSplitter = new RecursiveCharacterTextSplitter({
        chunkSize: 300,
        chunkOverlap: 100,
    });
    const splits = await textSplitter.splitDocuments(docs);

    const vectorStore = await MemoryVectorStore.fromDocuments(
        splits,
        javaDocsEmbedding
    );

    const retriever = vectorStore.asRetriever();
    return retriever;
}

export const LoadTestCases = async () => {
    const { testCaseContent, testCaseMetaData } = getAllTestCaseScriptChunkPair()

    const vectorStore = await MemoryVectorStore.fromTexts(
        testCaseContent,
        testCaseMetaData,
        safScriptEmbedding
    );

    const retriever = vectorStore.asRetriever();
    return retriever;
}
