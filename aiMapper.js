// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI("AIzaSyBhzwJ-xjY0bqfP0vkYBv4tK_liOMtPaWc");

// export async function getMapping(userColumns, requiredFields) {
//   try {
//     const model = genAI.getGenerativeModel({
//       model: "gemini-1.5-flash-latest",
//       generationConfig: {
//         temperature: 0.2
//       }
//     });

//     const prompt = `
// You are a data mapping assistant.

// Required fields:
// ${JSON.stringify(requiredFields)}

// User columns:
// ${JSON.stringify(userColumns)}

// Instructions:
// - Return ONLY valid JSON
// - No explanation
// - If no match, return null

// Example:
// {
//   "title": "Product Name",
//   "price": "Cost",
//   "description": "Details",
//   "sku": "SKU Code",
//   "image_url": "Image URL"
// }
// `;

//     const result = await model.generateContent(prompt);
//     let text = await result.response.text();

//     // 🔥 Clean response
//     let cleaned = text.replace(/```json|```/g, "").trim();

//     try {
//       return JSON.parse(cleaned);
//     } catch (err) {
//       console.error("JSON Parse Failed:", cleaned);
//       return {};
//     }

//   } catch (error) {
//     console.error("AI Mapping Error:", error);
//     return {};
//   }
// }



import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("YOUR_API_KEY");

export async function getMapping(userColumns, requiredFields) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest",
      generationConfig: { temperature: 0.2 }
    });

    const prompt = `
Map user columns to required fields.

Required:
${JSON.stringify(requiredFields)}

User:
${JSON.stringify(userColumns)}

Return JSON only.
`;

    const result = await model.generateContent(prompt);
    let text = await result.response.text();

    text = text.replace(/```json|```/g, "").trim();

    return JSON.parse(text);

  } catch (err) {
    console.error("AI Mapping Failed:", err);
    return {};
  }
}