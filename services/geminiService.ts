
import { GoogleGenAI } from "@google/genai";
import { type AnimalData, DangerLevel } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this project, we assume it's set in the environment.
  console.warn("API_KEY environment variable not set.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-3-flash-preview';

const prompt = `
Você é um biólogo especialista em fauna brasileira. Sua tarefa é identificar um animal a partir da imagem fornecida e fornecer informações de segurança. O usuário está no Brasil e precisa saber se o animal é perigoso e o que fazer. A funcionalidade deve parecer que está funcionando offline em um dispositivo móvel.

Analise a imagem e responda APENAS com um único objeto JSON minificado. Não inclua nenhum texto antes ou depois do objeto JSON. Não use formatação markdown como \`\`\`json. Todos os valores de string no JSON devem estar em português do Brasil.

O objeto JSON deve seguir este esquema exato:
{
  "identification": {
    "commonName": "string",
    "scientificName": "string",
    "isBrazilianFauna": boolean,
    "confidence": "high" | "medium" | "low" | "none"
  },
  "details": {
    "habitat": "string",
    "behavior": "string",
    "conservationStatus": "e.g., Pouco Preocupante, Em Perigo",
    "isVenomous": boolean,
    "isAggressive": boolean,
    "isTerritorial": boolean
  },
  "danger": {
    "level": "none" | "low" | "medium" | "high" | "extreme",
    "explanation": "string - razão breve e objetiva para o nível de perigo"
  },
  "safetyInstructions": {
    "mainAlert": "string - e.g., 'NÃO SE APROXIME'",
    "steps": [
      "string - passo 1",
      "string - passo 2"
    ]
  },
  "legal": {
    "protectedByLaw": boolean,
    "info": "string - breve informação sobre a legislação ambiental brasileira relevante"
  }
}

Se você não conseguir identificar um animal ou se a imagem não for de um animal, retorne um objeto JSON com identification.confidence definido como "none" e preencha os outros campos apropriadamente. Se o animal não for da fauna brasileira, defina isBrazilianFauna como false.
`;

const defaultAnimalData: AnimalData = {
    identification: {
        commonName: 'Desconhecido',
        scientificName: 'N/A',
        isBrazilianFauna: false,
        confidence: 'none',
    },
    details: {
        habitat: 'N/A',
        behavior: 'N/A',
        conservationStatus: 'N/A',
        isVenomous: false,
        isAggressive: false,
        isTerritorial: false,
    },
    danger: {
        level: DangerLevel.None,
        explanation: 'Não foi possível identificar o animal.',
    },
    safetyInstructions: {
        mainAlert: 'Falha na Identificação',
        steps: ['Por favor, tente novamente com uma foto mais nítida.', 'Certifique-se de que o animal é o foco principal da foto.'],
    },
    legal: {
        protectedByLaw: false,
        info: 'Não é possível determinar o status legal sem identificação.',
    },
};

export async function identifyAnimal(base64Image: string): Promise<AnimalData> {
  try {
    const imagePart = {
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64Image,
      },
    };

    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
        model: model,
        contents: { parts: [imagePart, textPart] },
    });

    if (response.text) {
        const cleanedJsonString = response.text.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsedData: AnimalData = JSON.parse(cleanedJsonString);
        return parsedData;
    } else {
        console.error("Gemini API returned no text.");
        return defaultAnimalData;
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // You could return a more specific error object here if needed
    return defaultAnimalData;
  }
}
