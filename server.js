import express from "express";
import multer from "multer";
import XLSX from "xlsx";
import fs from "fs";
import cors from "cors";
import { Parser } from "json2csv";

import { getMapping } from "./aiMapper.js";
import { transformData } from "./transformer.js";
import { requiredFields } from "./template.js";
import { validationRules, validateRow } from "./validation.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.static("."));

const upload = multer({ dest: "uploads/" });


// ✅ Home
app.get("/", (req, res) => {
  res.send("<h2>CSV Mapping Tool Running ✅</h2>");
});


// 🚀 STEP 1: Analyze File
app.post("/analyze", upload.single("file"), async (req, res) => {
  try {
    const workbook = XLSX.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);

    if (!data.length) {
      return res.status(400).send("Empty file");
    }

    const userColumns = Object.keys(data[0]);

    let mapping = await getMapping(userColumns, requiredFields);

    // Fallback mapping
    if (!mapping || Object.keys(mapping).length === 0) {
      mapping = {};
      requiredFields.forEach(field => {
        const match = userColumns.find(col =>
          col.toLowerCase().includes(field)
        );
        mapping[field] = match || null;
      });
    }

    res.json({
      userColumns,
      mapping,
      data
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Analyze error");
  }
});


// 🚀 STEP 2: Generate CSV + Validation
app.post("/generate", async (req, res) => {
  try {
    const { data, mapping } = req.body;

    if (!data || !mapping) {
      return res.status(400).send("Invalid input");
    }

    // Transform
    const transformedData = transformData(data, mapping, requiredFields);

    // 🔥 VALIDATION
    let validationErrors = [];

    transformedData.forEach((row, index) => {
      const errors = validateRow(row, validationRules);

      if (Object.keys(errors).length > 0) {
        validationErrors.push({
          row: index + 1,
          errors
        });
      }
    });

    // ❌ STOP if errors
    if (validationErrors.length > 0) {
      return res.status(400).json({
        message: "Validation failed",
        errors: validationErrors
      });
    }

    // Convert to CSV (FIXED ORDER)
    const parser = new Parser({ fields: requiredFields });
    const csv = parser.parse(transformedData);

    const outputPath = `outputs/output_${Date.now()}.csv`;
    fs.writeFileSync(outputPath, csv);

    res.download(outputPath);

  } catch (err) {
    console.error(err);
    res.status(500).send("Generate error");
  }
});


app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});