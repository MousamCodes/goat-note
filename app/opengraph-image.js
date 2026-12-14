import { ImageResponse } from "next/og";

export const alt = "Goat Note · Chat with your college PDFs, with page citations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = ["Answers cite the page", "Chat across many PDFs", "Exam-style Q&A"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "64px 72px",
          background: "#ffffff",
          backgroundImage:
            "radial-gradient(circle at 8% 12%, rgba(167,139,250,0.35), transparent 32%), radial-gradient(circle at 92% 18%, rgba(125,211,252,0.4), transparent 30%), radial-gradient(circle at 70% 100%, rgba(252,211,77,0.35), transparent 32%), linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px",
          color: "#18181b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 620 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", width: 50, height: 50, borderRadius: 14, background: "#18181b", color: "#fff", fontSize: 30, fontWeight: 700, alignItems: "center", justifyContent: "center" }}>G</div>
            <div style={{ fontSize: 38, fontWeight: 700 }}>Goat Note</div>
          </div>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, marginTop: 40 }}>
            Chat with your college PDFs.
          </div>
          <div style={{ fontSize: 28, color: "#52525b", marginTop: 20, lineHeight: 1.4 }}>
            Ask questions across your notes and textbooks, and revise with generated Q&amp;A.
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
            {chips.map((c) => (
              <div key={c} style={{ display: "flex", fontSize: 22, padding: "9px 18px", borderRadius: 999, border: "2px solid #e4e4e7", background: "rgba(255,255,255,0.85)" }}>
                {c}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", width: 400, gap: 14 }}>
          <div style={{ display: "flex", alignSelf: "flex-end", maxWidth: 330, fontSize: 22, padding: "14px 18px", borderRadius: "18px 18px 4px 18px", background: "#18181b", color: "#fff" }}>
            What is normalization in DBMS?
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 21, padding: "16px 18px", borderRadius: "18px 18px 18px 4px", background: "#ffffff", border: "2px solid #e4e4e7", lineHeight: 1.4, boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex" }}>Organising tables to cut out repeated data, using normal forms 1NF to BCNF.</div>
            <div style={{ display: "flex", marginTop: 12, alignSelf: "flex-start", fontSize: 18, padding: "4px 12px", borderRadius: 999, background: "#ede9fe", color: "#6d28d9" }}>
              DBMS Notes.pdf · p. 42
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
