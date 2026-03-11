// Wende.ai — Client AssemblyAI (Transcription + sous-titres SRT)

interface TranscribeOptions {
  audioUrl: string;
  languageCode?: string; // "fr" | "en" | auto-détection
}

// Lancer une transcription
export async function transcribe({ audioUrl, languageCode }: TranscribeOptions) {
  const response = await fetch("https://api.assemblyai.com/v2/transcript", {
    method: "POST",
    headers: {
      Authorization: process.env.ASSEMBLYAI_API_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      audio_url: audioUrl,
      language_code: languageCode || undefined,
      language_detection: !languageCode,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`[AssemblyAI] Erreur ${response.status}: ${error}`);
  }

  return response.json();
}

// Vérifier le statut d'une transcription
export async function getTranscript(transcriptId: string) {
  const response = await fetch(
    `https://api.assemblyai.com/v2/transcript/${transcriptId}`,
    {
      headers: {
        Authorization: process.env.ASSEMBLYAI_API_KEY!,
      },
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`[AssemblyAI] Erreur ${response.status}: ${error}`);
  }

  return response.json();
}

// Récupérer les sous-titres SRT
export async function getSubtitles(transcriptId: string, format: "srt" | "vtt" = "srt") {
  const response = await fetch(
    `https://api.assemblyai.com/v2/transcript/${transcriptId}/${format}`,
    {
      headers: {
        Authorization: process.env.ASSEMBLYAI_API_KEY!,
      },
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`[AssemblyAI] Erreur sous-titres ${response.status}: ${error}`);
  }

  return response.text();
}
