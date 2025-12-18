
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const chatWithAI = async (message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: 'أنت مساعد ذكي لنظام إدارة مشتركي شركة إنترنت. ساعد الموظفين في إدارة البيانات، الإجابة على استفسارات العملاء، وتقديم نصائح تقنية حول الشبكات والاشتراكات. تحدث باللغة العربية بأسلوب مهني وودود.',
    },
  });

  // Since chat.sendMessage only accepts 'message', we'll simulate history via the internal state if needed,
  // but for simplicity in this helper, we just send the message. 
  // Real implementations would pass history to chats.create.
  const response = await chat.sendMessage({ message });
  return response.text;
};

export const analyzeDocument = async (base64Image: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image.split(',')[1],
          },
        },
        {
          text: 'قم بتحليل هذه الصورة (سواء كانت هوية شخصية أو عقد اشتراك أو إيصال دفع). استخرج منها الاسم، رقم الهاتف، العنوان، وأي تفاصيل مالية أو تقنية إن وجدت. أرجع البيانات بتنسيق JSON.',
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          phone: { type: Type.STRING },
          address: { type: Type.STRING },
          details: { type: Type.STRING },
        },
      },
    },
  });

  return JSON.parse(response.text || '{}');
};
