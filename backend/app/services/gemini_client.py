import os
import time

from dotenv import load_dotenv
from google import genai
from google.genai import errors, types

load_dotenv()

# Models are tried in this order. If one is busy, we move to the next.
MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash"]

TRIES_PER_MODEL = 2   # how many times we try each model
WAIT_SECONDS = 2      # short pause before trying again


def generate_json_text(prompt: str) -> str:
    """Ask Gemini for a JSON answer, retrying and falling back if it is busy."""
    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    last_error = None

    for model in MODELS:
        for attempt in range(TRIES_PER_MODEL):
            try:
                response = client.models.generate_content(
                    model=model,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        response_mime_type="application/json"
                    )
                )
                return response.text

            except errors.ServerError as error:
                # 5xx errors such as 503 "high demand": wait, then try again
                last_error = error
                print(f"Gemini busy ({model}, try {attempt + 1}): {error}")
                time.sleep(WAIT_SECONDS)

            except errors.ClientError as error:
                last_error = error

                # 429 (quota used up) or 404 (model not found):
                # this model will not work right now, so go to the next one
                if error.code in (404, 429):
                    print(f"Skipping {model}: {error}")
                    break

                # Any other 4xx error (for example a wrong API key) will not
                # be fixed by retrying, so stop and report it.
                raise

    raise last_error
