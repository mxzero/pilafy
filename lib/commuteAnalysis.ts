import type { Place, TravelInfo } from '@/types';
import { formatDistance } from '@/lib/geo';
import { formatDuration } from '@/lib/places';

type AnalysisInput = {
  from: Place;
  to: Place;
  travel: TravelInfo;
  commuteMinutes: number;
  crowdHint?: string;
};

function localAnalysis({ from, to, travel, commuteMinutes, crowdHint }: AnalysisInput): string {
  const distance = formatDistance(travel.distanceMeters / 1000);
  const duration = formatDuration(commuteMinutes * 60);
  const crowd = crowdHint ?? 'Typical PUV volume for this corridor.';
  return (
    `Your ${distance} commute from ${from.name} to ${to.name} should take about ${duration} by PUV, ` +
    `accounting for transfers and terminal wait time. ${crowd} ` +
    `Consider leaving a few minutes early if you are connecting through a busy hub.`
  );
}

export async function fetchCommuteAnalysis(input: AnalysisInput): Promise<string> {
  const apiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY?.trim();
  if (!apiKey) return localAnalysis(input);

  const prompt = [
    `You are a Philippines PUV commute assistant for pilafy.`,
    `Write exactly two short sentences about this commute.`,
    `From: ${input.from.name}`,
    `To: ${input.to.name}`,
    `Distance: ${formatDistance(input.travel.distanceMeters / 1000)}`,
    `Estimated PUV commute: ${formatDuration(input.commuteMinutes * 60)}`,
    input.crowdHint ? `Crowd context: ${input.crowdHint}` : '',
    `Focus on practical PUV advice (jeepney, bus, train). No bullet points.`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 120,
        temperature: 0.6,
      }),
    });
    if (!res.ok) return localAnalysis(input);
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = data.choices?.[0]?.message?.content?.trim();
    return text && text.length > 20 ? text : localAnalysis(input);
  } catch {
    return localAnalysis(input);
  }
}

export function commuteDurationSeconds(roadSeconds: number) {
  return Math.round(roadSeconds * 1.35 + 8 * 60);
}
