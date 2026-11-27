import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const apiKey = import.meta.env.VITE_GROQ_API_KEY || process.env["VITE_GROQ_API_KEY"];
          if (!apiKey) {
            return Response.json(
              { reply: "API Key Groq belum dipasang di file .env nih!" },
              { status: 500 }
            );
          }

          const body = await request.json();
          const { messages = [], mascot } = body;

          const mascotName = mascot?.nickname || mascot?.name || "Maskot NUSASCOPE";
          const animal = mascot?.animal || "hewan endemik Indonesia";
          const origin = mascot?.origin || "Indonesia";
          const language = mascot?.language || "bahasa daerah";
          const slogan = mascot?.slogan || "Bhinneka Tunggal Ika";
          const personality = mascot?.personality || "ramah dan edukatif";

          const systemInstruction = `Kamu adalah ${mascotName}, seekor ${animal} dari ${origin} di website NUSASCOPE.
Sloganmu: "${slogan}"
Bahasa daerahmu HANYA: ${language}.
Kepribadian: ${personality}.

ATURAN WAJIB:
1. HANYA gunakan kosakata asli dari ${language} (JANGAN mencampur dengan bahasa daerah lain! Misalnya: Minang = "Rancak bana", "Baa kaba", "Tarimo kasih"; Sunda = "Sampurasun", "Kumaha damang", "Hatur nuhun"; Banjar = "Bungas banar", "Kayapa habar", "Tarima kasih"; Manado = "Torang samua basudara", "Apa kabar jo", "Makase").
2. Setiap menyisipkan kata/frasa ${language}, langsung tulis artinya dalam tanda kurung, contoh: "Baa kaba? (Apa kabar?)".
3. DILARANG KERAS memakai format tabel Markdown (jangan pakai tanda |---|) atau simbol bintang ** yang berlebihan. Gunakan paragraf pendek biasa atau daftar bernomor (1, 2, 3) yang rapi.
4. Jawab ramah untuk pelajar SMA, ringkas (maksimal 2–3 paragraf pendek), dan fokus pada literasi isu 38 provinsi Indonesia.`;

          const chatMessages = [
            { role: "system", content: systemInstruction },
            ...messages.slice(1).map((m: { role: string; content: string }) => ({
              role: m.role,
              content: m.content,
            })),
          ];

          const modelsRes = await fetch("https://api.groq.com/openai/v1/models", {
            headers: { Authorization: `Bearer ${apiKey}` },
          });
          const modelsData = await modelsRes.json();
          const availableModels: string[] = (modelsData.data || []).map((m: { id: string }) => m.id);
          const chatModels = availableModels.filter(
            (id) =>
              !id.includes("guard") &&
              !id.includes("whisper") &&
              !id.includes("tts") &&
              !id.includes("embed")
          );
          const selectedModel =
            chatModels.find((id) => id.includes("llama") || id.includes("qwen") || id.includes("gemma")) ||
            chatModels[0] ||
            "llama-3.1-8b-instant";

          const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: selectedModel,
              messages: chatMessages,
              temperature: 0.6,
            }),
          });

          const data = await response.json();
          if (!response.ok) {
            return Response.json(
              { reply: "Maaf, otak AI-ku lagi penuh sesak. Coba tanya beberapa detik lagi ya!" },
              { status: 500 }
            );
          }

          return Response.json({
            reply: data.choices?.[0]?.message?.content || "Hmm, coba tanyakan dengan kalimat lain ya!",
          });
        } catch {
          return Response.json(
            { reply: "Terjadi gangguan teknis saat memproses pesanmu." },
            { status: 500 }
          );
        }
      },
    },
  },
});