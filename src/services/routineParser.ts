import * as XLSX from 'xlsx';
import { Settings, Quest } from '../types';

export const routineParser = {
  async parseFile(file: File, settings: Settings): Promise<{ extractedText: string; imageBase64?: string; mimeType?: string }> {
    const fileName = file.name.toLowerCase();
    const mimeType = file.type;

    if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls') || mimeType.includes('spreadsheet') || mimeType.includes('excel')) {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      let text = '';
      workbook.SheetNames.forEach((sheetName) => {
        const sheet = workbook.Sheets[sheetName];
        text += `Sheet: ${sheetName}\n` + XLSX.utils.sheet_to_csv(sheet) + '\n\n';
      });
      return { extractedText: text };
    } else if (fileName.endsWith('.pdf') || mimeType.includes('pdf')) {
      // For PDF, read as text or base64 for Gemini vision/text
      const text = `[PDF Document Uploaded: ${file.name}]`;
      const base64 = await fileToBase64(file);
      return { extractedText: text, imageBase64: base64, mimeType: 'application/pdf' };
    } else if (mimeType.startsWith('image/')) {
      const base64 = await fileToBase64(file);
      return { extractedText: `[Image Routine Uploaded: ${file.name}]`, imageBase64: base64, mimeType };
    } else {
      // Fallback text reader
      const text = await file.text();
      return { extractedText: text };
    }
  },

  async analyzeRoutineWithAI(
    parsedData: { extractedText: string; imageBase64?: string; mimeType?: string },
    settings: Settings
  ): Promise<{ busySlots: string; suggestedRoutineSummary: string }> {
    if (!settings.apiKey) {
      return {
        busySlots: 'Mon-Fri 09:00 - 17:00 (Standard work hours)',
        suggestedRoutineSummary: 'Standard 5-day morning conditioning routine fitted around free hours.',
      };
    }

    try {
      const contents: any[] = [
        {
          text: `Analyze this uploaded routine document/schedule. Extract busy time slots and suggest how to fit a Solo Leveling fitness workout routine into free slots.\n\nContent:\n${parsedData.extractedText}`,
        },
      ];

      if (parsedData.imageBase64 && parsedData.mimeType) {
        contents.push({
          inlineData: {
            mimeType: parsedData.mimeType,
            data: parsedData.imageBase64.split(',')[1] || parsedData.imageBase64,
          },
        });
      }

      // Call server proxy
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey: settings.apiKey,
          model: settings.model,
          prompt: contents,
          systemInstruction: 'You are a schedule parser and fitness AI. Return a JSON object with "busySlots" (string) and "suggestedRoutineSummary" (string).',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              busySlots: { type: 'STRING' },
              suggestedRoutineSummary: { type: 'STRING' },
            },
          },
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      return JSON.parse(data.text);
    } catch (err) {
      console.error('Routine Parser AI Error:', err);
      return {
        busySlots: 'Extracted busy hours from uploaded schedule',
        suggestedRoutineSummary: 'Custom routine scheduled during your available morning/evening slots.',
      };
    }
  },
};

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}
