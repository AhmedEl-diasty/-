
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratorInputs, VideoMetadata } from "../types";

export const generateYouTubeMetadata = async (inputs: GeneratorInputs): Promise<VideoMetadata> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    أنت خبير سيو (SEO) متخصص في يوتيوب شورتس (YouTube Shorts). 
    قم بإنشاء بيانات تعريفية احترافية وجذابة للفيديو بناءً على المدخلات التالية:
    - محتوى الفيديو: ${inputs.content}
    - الجمهور المستهدف: ${inputs.audience}
    - الكلمات المفتاحية: ${inputs.keywords}

    يجب أن تكون النتائج باللغة العربية، موجهة لجذب المشاهدين وزيادة الانتشار.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          titles: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 catchy titles for YouTube Shorts"
          },
          description: {
            type: Type.STRING,
            description: "An optimized description for the video"
          },
          hashtags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "5-10 relevant hashtags starting with #"
          },
          tags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "10-15 SEO tags for the tags section"
          }
        },
        required: ["titles", "description", "hashtags", "tags"]
      }
    }
  });

  try {
    const result = JSON.parse(response.text || "{}");
    return result as VideoMetadata;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("فشل في معالجة البيانات من الذكاء الاصطناعي.");
  }
};
