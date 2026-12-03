# Prompt design notes

- **Role + task + rules.** Each prompt names a role (nutrition analyst, food-safety inspector, hygiene auditor, chef, dietitian-style planner) and lists the exact checks to perform.
- **Structured output.** Every call uses `response_mime_type="application/json"` with a Pydantic `response_schema`. This removes parsing errors and makes the dashboard possible.
- **Low temperature for analysis (0.2), higher for creative tasks (0.6).** Freshness and hygiene need consistency; recipes and meal plans benefit from variety.
- **Conservative safety bias.** The freshness prompt picks the less-fresh class when unsure and lowers confidence.
- **Honest limits.** Prompts tell the model to say what cannot be judged from the media, and the UI shows a disclaimer that results are estimates.
- **Guardrails.** The assistant stays on food topics and refers medical questions to professionals.

## Things to try and record for your report
- Compare Gemini 2.5 Flash vs Pro on freshness accuracy for 10 sample photos.
- Test with and without the user note on calorie accuracy.
- Test hygiene prompts on clips of different lengths.
