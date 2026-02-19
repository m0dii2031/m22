
import { GoogleGenAI } from "@google/genai";
import { Student } from "../types";

export const getStudentInsights = async (student: Student): Promise<string> => {
  // Correctly initialize GoogleGenAI with named parameter apiKey from environment variable
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    أنت مستشار تربوي خبير. قم بتحليل حالة الطالب التالي وتقديم توصيات مختصرة ومركزة للمعلمين وأولياء الأمور.
    البيانات:
    - الاسم: ${student.name}
    - معدل الدرجات: ${student.averageGrade}%
    - معدل الحضور: ${student.attendanceRate}%
    - نقاط السلوك: ${student.behaviorScore}/100
    - الملاحظات السلوكية الأخيرة: ${student.behavioralNotes.map(n => n.note).join('، ')}
    
    المطلوب: تقديم 3 نقاط تشمل (نقاط القوة، مجالات التحسين، وتوصية عملية). كن إيجابياً ومحفزاً باللغة العربية.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Safely extract text from GenerateContentResponse property
    return response.text || "لم نتمكن من توليد التحليلات حالياً.";
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "حدث خطأ أثناء محاولة الحصول على التحليلات الذكية.";
  }
};
