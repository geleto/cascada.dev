import {
  LLMAgent, SpeechGenerator, Transcriber
} from 'casai';
import type * as AI from 'ai';

export async function spokenSummary(
  file: File,
  models: {
    transcription: AI.TranscriptionModel;
    language: AI.LanguageModel;
    // Use a model that accepts streaming text,
    // e.g. elevenLabs.speech('eleven_flash_v2_5').
    speech: AI.SpeechModel;
  }
) {
  const transcribe = Transcriber({
    model: models.transcription
  });
  const summarize = LLMAgent.asStream({
    model: models.language,
    instructions: 'Summarize in two sentences.'
  });
  const speak = SpeechGenerator.asStream({
    model: models.speech
  });

  const { text } = await transcribe(file);
  const summary = await summarize(text);
  // The caller can play chunks from audioStream.
  return speak(summary.textStream);
}
