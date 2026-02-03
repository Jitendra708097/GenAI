import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import * as dotenv from 'dotenv';
dotenv.config();

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey:process.env.GEMINI_API_KEY
});

const response = await model.invoke("From Today going to start my GenAI journey with langchain framework so write content for readMe file");
console.log(response.content);