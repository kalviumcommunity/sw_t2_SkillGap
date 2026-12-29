
const fs = require("fs");
const { PDFParse } = require("pdf-parse");
const mammoth = require("mammoth");

const extractText = async (filePath, fileType) => {
    if (!fs.existsSync(filePath)) {
        throw new Error("Uploaded file not found.");
    }

    let extractedText = "";

    if (fileType === ".pdf") {
        const buffer = fs.readFileSync(filePath);

        const parser = new PDFParse({
            data: buffer
        });

        try {
            const result = await parser.getText();
            extractedText = result.text;
        } finally {
            await parser.destroy();
        }
    }

    else if (fileType === ".docx") {
        const result = await mammoth.extractRawText({
            path: filePath
        });

        extractedText = result.value;
    }

    else {
        throw new Error("Unsupported file format.");
    }

    extractedText = extractedText.trim();

    if (!extractedText) {
        throw new Error("No readable text found in the document.");
    }

    return extractedText;
};

module.exports = { extractText };
