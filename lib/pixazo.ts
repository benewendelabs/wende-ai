// Wende.ai — Client Pixazo (Images IA — agrégateur + CDN)
// Modèles : Flux Pro 1.1, Ideogram 3, GPT Image 1, DALL-E 3, etc.

export const IMAGE_MODELS = {
  "flux-pro-1.1": { id: "flux-pro-1.1", label: "Flux Pro 1.1", tier: "hd", credits: 4 },
  "ideogram-3": { id: "ideogram-3", label: "Ideogram 3", tier: "hd", credits: 4 },
  "gpt-image-1": { id: "gpt-image-1", label: "GPT Image 1", tier: "hd", credits: 4 },
  "dall-e-3": { id: "dall-e-3", label: "DALL-E 3", tier: "hd", credits: 4 },
  "flux-schnell": { id: "flux-schnell", label: "Flux Schnell", tier: "standard", credits: 2 },
} as const;

export const IMAGE_FORMATS = ["1:1", "16:9", "9:16", "4:3", "21:9"] as const;

export type ImageModelKey = keyof typeof IMAGE_MODELS;
export type ImageFormat = (typeof IMAGE_FORMATS)[number];

interface GenerateImageOptions {
  model: ImageModelKey;
  prompt: string;
  format?: ImageFormat;
  count?: number; // 1 à 4
}

export async function generateImage({ model, prompt, format = "1:1", count = 1 }: GenerateImageOptions) {
  const response = await fetch("https://api.pixazo.com/v1/generate", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.PIXAZO_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: IMAGE_MODELS[model].id,
      prompt,
      aspect_ratio: format,
      num_images: Math.min(count, 4),
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`[Pixazo] Erreur ${response.status}: ${error}`);
  }

  return response.json();
}

interface UpscaleImageOptions {
  imageUrl: string;
  scale: 2 | 4 | 8;
}

export async function upscaleImage({ imageUrl, scale = 4 }: UpscaleImageOptions) {
  const response = await fetch("https://api.pixazo.com/v1/upscale", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.PIXAZO_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      image_url: imageUrl,
      scale,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`[Pixazo] Erreur upscale ${response.status}: ${error}`);
  }

  return response.json();
}
