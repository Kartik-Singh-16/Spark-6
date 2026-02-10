// server/llm-provider.js
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { AzureChatOpenAI } from "@langchain/openai";
import { ChatOllama } from "@langchain/ollama";

/**
 * Returns a LangChain chat model based on env:
 *   LLM_PROVIDER = AZURE | GOOGLE | OLLAMA
 */
export function getChatModel() {
  const endpoint   = (process.env.AZURE_OPENAI_ENDPOINT || "").replace(/\/+$/, "");
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT; // e.g. "gpt-4.1"
  const apiVersion = process.env.AZURE_OPENAI_API_VERSION || "2024-12-01-preview";
  const apiKey     = process.env.AZURE_OPENAI_KEY;

  if (!endpoint || !deployment || !apiKey) {
    throw new Error(
      "Missing Azure config: AZURE_OPENAI_ENDPOINT, AZURE_OPENAI_DEPLOYMENT, AZURE_OPENAI_KEY must be set."
    );
  }
  return new AzureChatOpenAI({
      // LangChain’s Azure integration parameters:
      azureOpenAIApiKey: apiKey,
      azureOpenAIApiInstanceName: "o9-pmm.cognitiveservices",
      azureOpenAIApiDeploymentName: deployment,
      azureOpenAIApiVersion: apiVersion,
      // (Optional) if your domain isn't the default, set env AZURE_OPENAI_BASE_PATH to `${endpoint}/openai/deployments/${deployment}`
    });
  }
