import { Transcriber } from 'casai';
import type { TranscriptionModel } from 'ai';

// Pass a model that accepts WAV audio.
// Keep provider keys on the server.
export async function transcribeVideo(
  video: File,
  model: TranscriptionModel
) {
  const transcribe = Transcriber.loadsAudio({
    model,
    fileAudioTarget: {
      format: 'wav', codec: 'pcm_s16le'
    }
  });

  // Only the audio goes to the model.
  const { text } = await transcribe(video);
  return text;
}
