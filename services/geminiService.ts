
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFinancialInsights = async (transactions: Transaction[], userBalance: number) => {
  try {
    const prompt = `
      As a personal financial assistant, analyze the following recent transactions and current balance.
      Current Balance: $${userBalance}
      Transactions: ${JSON.stringify(transactions)}

      Provide a short, helpful 2-sentence insight about spending habits or financial health.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Keep monitoring your spending to maintain a healthy financial balance.";
  }
};
