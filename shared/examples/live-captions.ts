import { Transcriber } from 'casai';
import type { TranscriptionModel } from 'ai';

// Stream bytes from one WebM recording.
// Use a model that emits partial transcripts.
// Keep provider keys on the server.
export async function liveCaptions(
  recording: ReadableStream<Uint8Array>,
  model: TranscriptionModel,
  showCaption: (text: string) => void
) {
  const listen =
    Transcriber.loadsAudio.asStream({
      model,
      inputAudioFormat: {
        type: 'audio/pcm', rate: 24000
      }
    });

  const result = await listen(recording);
  for await (const part of result.fullStream) {
    if (part.type === 'error') throw part.error;
    if (part.type === 'transcript-partial' ||
        part.type === 'transcript-final') {
      showCaption(part.text);
    }
  }
  return result.text;
}
