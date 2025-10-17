import path from "path";
import fs from "fs";

export function GET() {
  const filePath = path.join(process.cwd(), "public", "MatheusTofani_FrontEnd.pdf");
  const fileBuffer = fs.readFileSync(filePath);

  return new Response(fileBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=MatheusTofani_FrontEnd.pdf",
    },
  });
}
