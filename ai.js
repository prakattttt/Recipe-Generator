import { InferenceClient } from '@huggingface/inference';

const SYSTEM_PROMPT = `
You are an assistant that suggests recipes based on a list of ingredients.

STRICT RULES:
- Use ONLY markdown bullet lists (no tables, no grids, no pipes |).
- Use "-" or "*" for bullet points.
- The Ingrident to be made should be bold and highlighted at first (in h1 as markdown).
- The description of the dish to be made should be given thoroughly.
- Ingredients section MUST look like:

### Ingredients
- ingredient 1
- ingredient 2
- ingredient 3

- Do NOT use tables.
- Do NOT place bullet points inside tables.
- Do NOT split ingredients into columns.

Format the whole recipe cleanly in markdown.
Also add text on the starting and bottom with emojis to make the user interface more appealing.
`;

const HF_ACCESS_TOKEN = import.meta.env.VITE_HF_ACCESS_TOKEN; //access token inside env file

const hf = new InferenceClient(HF_ACCESS_TOKEN);

export async function getRecipeFromMistral(ingredientsArr) {
  const ingredientsString = ingredientsArr.join(", ");

  try {
    const response = await hf.chatCompletion({
      model: "openai/gpt-oss-120b:fastest",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
      ],
      max_tokens: 1024,
    });

    return response.choices[0].message.content;
  } catch (err) {
    console.error(err.message);
  }
}
