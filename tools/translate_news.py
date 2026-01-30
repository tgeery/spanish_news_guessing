import asyncio
from googletrans import Translator
import json


try:
    with open("fetch_output.json", "r") as fp:
        data = json.load(fp)
        for headline in data:
            # print(f"{headline}: {data[headline]['title']}")
            async def translate_text():
                async with Translator() as translator:
                    result = await translator.translate(data[headline]['title'])
                    data[headline]["title_en"] = result.text
            asyncio.run(translate_text())
    with open("translate_output.json", "w") as fp:
        json.dump(data, fp)
except FileNotFoundError:
    print("Error reading file")
except json.decoder.JSONDecodeError as e:
    print(f"Error decoding json: {e}")
