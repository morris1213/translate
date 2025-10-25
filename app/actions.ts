'use server';

export async function translateText(
  fromLanguage: string,
  toLanguage: string,
  text: string
): Promise<string> {
  if (!text) {
    return '';
  }

  try {
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLanguage}|${toLanguage}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.responseStatus !== 200) {
        throw new Error(`API error! status: ${data.responseStatus} - ${data.responseDetails}`);
    }

    return data.responseData.translatedText;

  } catch (error) {
    console.error('Error translating text:', error);
    // The front-end will catch this and display a generic error message.
    throw new Error('Translation failed');
  }
}
