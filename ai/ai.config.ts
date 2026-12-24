import { createOpenRouter } from "@openrouter/ai-sdk-provider";

export function getAgentModel() {
  const provider = createOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
  });

  const modelId =
    process.env.OPENROUTER_DEFAULT_MODEL || "nvidia/nemotron-3.5-super-vl:free";

  return provider(modelId);
}
