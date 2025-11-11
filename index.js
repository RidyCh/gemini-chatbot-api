import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = "gemini-2.5-flash";

app.use(express.json());
app.use(cors());
app.use(express.static('public'));

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

app.post('/api/chat', async (req, res) => {
    const { messages } = req.body;

    try {
        if(!Array.isArray(messages)) throw new Error('Messages must be an array!');

        const contents = messages.map(({ role, content }) => ({
            role,
            parts: [{ text: content }]
        }));

        const response = await ai.models.generateContent({ 
            model: GEMINI_MODEL, 
            contents
        });
        res.status(200).json({ result: response.text });
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: e.message })
    }
});

