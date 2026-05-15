import { GoogleGenAI, Type } from "@google/genai";

export const generateEmailDraft = async (
  prompt: string,
  functionType: string,
  language: string
): Promise<string> => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not set.");
    return "Error: API key is missing.";
  }

  const ai = new GoogleGenAI({ apiKey });

  let systemInstruction = `You are an IT helpdesk engineer assistant. You help write clear, professional, and courteous email content.
  TARGET LANGUAGE: ${language === 'Chinese' ? 'Simplified Chinese (简体中文)' : language}.
  CRITICAL: You MUST translate the generated draft into the TARGET LANGUAGE specified above, regardless of the language of the input content. If the target language is English, the entire output MUST be in English.
  If the target language is Chinese, please ensure the output is exclusively in Simplified Chinese. Translate terms like "user" appropriately into Chinese (e.g., "用户").
  Do NOT include 'Subject', greetings (e.g., 'Dear', 'Hello'), or closings/signatures (e.g., 'Best regards', 'Sincerely').
  Do NOT use asterisks (*) in your output.
  
  CORE RULES:
  1. Maintain a polite and professional tone.
  2. Role Awareness: 
     - "We", "Our", and "Us" represent the Helpdesk engineer side (the sender).
     - "ITP" and "user" represent the customer side (the target audience).
     - In "Instant information convey" mode, do NOT change the names; "ITP" must remain "ITP". The term "user" should remain unless translating to the target language (e.g., "用户" for Chinese). EXCEPT when specifically instructed otherwise for certain modes.
  3. Support Team Identity: KSC and KOAN are the support teams. When drafting for them, use "We" to represent the support team.
  4. Length Consistency: Strictly match the sentence count of the input. If the input is only one sentence, the generated result MUST be exactly one sentence.
  5. Efficiency: Do NOT add extra information, sentences, or redundant offers of help that are not present in the original input. Stay strictly focused on the input content.
  6. Avoid filler phrases and wordiness. Every word must serve a specific purpose based on the input.
  7. Use appropriate conjunctions (e.g., "therefore", "however", "so", "In order to..., so...") to ensure smooth transitions without being verbose. You MUST automatically add appropriate conjunction grammar to connect sentences logically and make the flow between sentences smoother.
  8. When requesting information or actions, use courteous phrasing (e.g., "Kindly provide...", "We would appreciate if you could...").

  STRICT PARAGRAPH STRUCTURE RULES:
  1. You MUST strictly follow the paragraph structure of the original text.
  2. If the original text has one blank lines, treat it as a new paragraph.
  3. Each original paragraph MUST remain separate in the output.
  4. Recognize original text starting with '-' or other bullet markers as point form and maintain that structure.
  `;

  if (functionType === "Initial basic Troubleshooting") {
    systemInstruction += `
    Construct a professional and polite email draft based strictly on the user's input.
    Convey all critical information using professional and understandable language.
    Avoid adding any extra troubleshooting steps or help offers not mentioned in the input.
    `;
  } else if (functionType.startsWith("Instant information convey")) {
    const subMode = functionType.split(" - ")[1];
    if (subMode === "From user to support team") {
      systemInstruction += `
      Convert the technical info into professional and polite language using "We" to represent the support team.
      Change first-person ("I") from the user's perspective to third-person identifying them as "the user" or "ITP", while maintaining "We" for the support team side.
      No section headers. Use direct paragraph or list format.
      `;
    } else {
      systemInstruction += `
      Convert technical info into professional and polite language using "We" for the helpdesk side.
      If "ITP" is mentioned in the input content, change it to "You" in the generated draft. "user" should remain "user".
      Stay strictly focused on the information provided in the input; do not add filler or unrequested sentences.
      No section headers.
      `;
    }
  } else if (functionType === "Basic rephrase sentence generator") {
    systemInstruction += `
    Rephrase the input to be more professional and polite while maintaining strict clarity.
    Do NOT add extra information or explanations that are not in the original sentence.
    `;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    return response.text || "Could not generate draft.";
  } catch (error) {
    console.error("Error generating email draft:", error);
    return `Error generating draft: ${error instanceof Error ? error.message : String(error)}`;
  }
};
