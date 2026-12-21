import { LLMAgent, z } from 'casai';
import { Output } from 'ai';
import { openai } from '@ai-sdk/openai';

const findTasks = LLMAgent.asStream({
  model: openai.chat('gpt-4o-mini'),
  instructions: 'List the action items.',
  output: Output.array({ element: z.string() })
});

const result = await findTasks(
  'Mia will send the draft. Jo will review it.'
);

for await (const task of result.elementStream) {
  console.log(task);
}

const tasks = await result.output;
console.log(tasks.length, 'tasks in total');
