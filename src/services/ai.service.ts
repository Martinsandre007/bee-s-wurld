
import { Injectable } from '@angular/core';
import { GoogleGenAI } from "@google/genai";

declare var process: any;

@Injectable({
  providedIn: 'root'
})
export class AIService {
  private ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

  async getMuseSuggestion(context: string, currentText: string, type: 'plot' | 'character' | 'world' = 'plot') {
    const prompts = {
      plot: `Suggest three unexpected plot twists to help me continue.`,
      character: `Suggest a subtle character detail or internal conflict for the protagonist.`,
      world: `Describe a sensory detail about the surrounding environment that heightens the mood.`
    };

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Book Context: "${context}". Current passage: "${currentText}". ${prompts[type]} Keep suggestions brief.`,
        config: { thinkingConfig: { thinkingBudget: 0 } }
      });
      return response.text;
    } catch (error) {
      return 'Maybe a sudden change in environment or a mysterious arrival...';
    }
  }

  async researchFact(query: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Provide accurate historical or scientific facts for a writer researching: "${query}".`,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });
      
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      return {
        text: response.text,
        sources: sources.map((s: any) => ({
          uri: s.web?.uri,
          title: s.web?.title
        })).filter((s: any) => s.uri)
      };
    } catch (error) {
      console.error('Research error:', error);
      return { text: 'Unable to connect to research databases.', sources: [] };
    }
  }

  async generateFormattingDescription(title: string, genre: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Describe a unique digital book formatting process for a ${genre} book titled "${title}". Focus on artistic AI tasks like "applying custom ligatures", "dynamic kerning", or "thematic spacing". Keep it very short, under 12 words.`,
        config: {
          thinkingConfig: { thinkingBudget: 0 }
        }
      });
      return response.text;
    } catch (error) {
      return 'Optimizing layout for readability and style...';
    }
  }

  async calculateHealthScore(content: string) {
    if (!content || content.length < 50) return 0;
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Analyze this manuscript snippet for "narrative health". Rate from 0-100 based on richness, structure, and engagement. Return ONLY the number. Content: "${content.substring(0, 1000)}"`,
        config: { thinkingConfig: { thinkingBudget: 0 } }
      });
      const score = parseInt(response.text.trim());
      return isNaN(score) ? 50 : Math.min(100, Math.max(0, score));
    } catch (error) {
      return 50;
    }
  }
}
