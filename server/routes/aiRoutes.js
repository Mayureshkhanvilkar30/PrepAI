const express = require('express');
const multer = require('multer');
const PDFParser = require("pdf2json"); // 🟢 New Library
const { GoogleGenerativeAI } = require('@google/generative-ai');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/analyze', upload.single('resume'), async (req, res) => {
    try {
        const { jobDescription } = req.body;

        if (!req.file || !jobDescription) {
            return res.status(400).json({ message: "Bhava, Resume ani Job Description donhi garjeche aahet!" });
        }

        // 🟢 PDF to Text Conversion (using pdf2json)
        const pdfParser = new PDFParser(this, 1);
        
        const resumeText = await new Promise((resolve, reject) => {
            pdfParser.on("pdfParser_dataError", errData => reject(errData.parserError));
            pdfParser.on("pdfParser_dataReady", pdfData => {
                // PDF json data tun text extract karne
                const text = pdfData.Pages.map(page => 
                    page.Texts.map(t => decodeURIComponent(t.R[0].T)).join(" ")
                ).join("\n");
                resolve(text);
            });
            pdfParser.parseBuffer(req.file.buffer);
        });

        router.post('/test-ai', async (req, res) => {
    try {
        console.log("Testing AI Key...");
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent("Say hello!");
        res.status(200).json({ success: true, response: result.response.text() });
    } catch (error) {
        console.error("DEBUG ERROR:", error.message);
        res.status(500).json({ error: error.message });
    }
});

        // Gemini AI setup
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        
        const prompt = `
        Act as an expert Technical Recruiter. 
        Resume: ${resumeText}
        Job Description: ${jobDescription}
        Analyze the resume and return ONLY a raw JSON object with:
        {
            "matchPercentage": number,
            "missingSkills": ["skill1", "skill2"],
            "strengths": ["skill3", "skill4"]
        }
        No markdown, no extra text.
        `;

        const result = await model.generateContent(prompt);
        let responseText = result.response.text();
        
        responseText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();

        const analysis = JSON.parse(responseText);
        res.status(200).json(analysis);

    } catch (error) {
        console.error("AI Analysis Error:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
});

module.exports = router;