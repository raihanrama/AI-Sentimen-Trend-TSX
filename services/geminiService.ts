
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';
import { Sentiment } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A concise summary of the trending topic, capturing the key points of the public discussion.",
    },
    sentiment: {
      type: Type.STRING,
      enum: [Sentiment.Positive, Sentiment.Negative, Sentiment.Neutral],
      description: "The overall public sentiment towards the topic. Must be one of: 'Positive', 'Negative', or 'Neutral'.",
    },
  },
  required: ["summary", "sentiment"],
};

export const analyzeTrend = async (topic: string): Promise<AnalysisResult> => {
  if (!topic) {
    throw new Error("Topic cannot be empty.");
  }
  
  try {
    const prompt = `Analyze the public sentiment for the following trending topic: "${topic}". 
    
    Based on general public discourse, news articles, and social media discussions, provide:
    1. A brief, neutral summary of what the topic is about.
    2. The overall public sentiment (Positive, Negative, or Neutral).
    
    Return the result in JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.2,
      },
    });

    const responseText = response.text.trim();
    const parsedJson = JSON.parse(responseText);

    // Validate the sentiment value against the enum
    const sentimentValue = parsedJson.sentiment;
    if (!Object.values(Sentiment).includes(sentimentValue)) {
        console.warn(`Received unknown sentiment: ${sentimentValue}. Defaulting to Neutral.`);
        parsedJson.sentiment = Sentiment.Neutral;
    }

    return parsedJson as AnalysisResult;

  } catch (error) {
    console.error("Error analyzing trend with Gemini API:", error);
    throw new Error("Failed to get analysis from AI. The topic may be sensitive or the service may be temporarily unavailable.");
  }
};
