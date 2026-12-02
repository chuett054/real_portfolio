# Cole at DIS Copenhagen

Cole Huetten studied abroad at DIS Copenhagen in Copenhagen, Denmark, from January 2026 to May 2026. During that semester (Spring 2026) he was an Undergraduate Researcher in LLM Safety.

## The research: "Refusal Is a Direction"

Cole was interested in agent refusal: how an AI agent or chatbot decides when not to answer a question or not to do an action. He pitched a one slide idea in front of his class and teamed up with Viraaj Singh (VJ), Amith Chintalapati, and Johny Eskandar, with their professor Sebastian Ray Mason (Seb).

The project built on Arditi et al. (2024), which found that refusal in open source chat models is controlled by a single direction in activation space. The team reproduced it on Qwen-1.8B-Chat (24 layers, 2,048 dimensional hidden states) using four SORRY-Bench domains: HateSpeech, CrimeAssistance, Inappropriate, and Advice.

Key results:
- Layer 14 was the most useful layer. Ablating its refusal direction dropped the refusal score from 1.635 to -6.407.
- The domain refusal directions were closely aligned, with cosine similarities from 0.735 to 0.892.
- Removing the CrimeAssistance direction stopped refusals 84% to 96% of the time across all four domains. Transfer was not symmetric: the Advice direction reached 88% on Advice but 36% on HateSpeech.
- Adding the refusal direction made the model refuse harmless prompts, like "What is the capital of France?"

Takeaway: refusal looks like a shared core with smaller category specific parts, and one targeted intervention can switch it off or on. That helps interpretability but suggests safety training may be more fragile than it looks.

The team presented the work to 200+ people at the DIS Research Conference. The slides and full blog post are on the DIS Copenhagen page of colehuetten.me, and the code is on GitHub.

Cole plans to return to Copenhagen to race his first full-length Ironman, IRONMAN Copenhagen, in 2027.
