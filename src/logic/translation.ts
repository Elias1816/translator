import { Translation } from '@capacitor-mlkit/translation'

export const translateText = async (
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> => {
  try {
    const result = await Translation.translate({
      text,
      sourceLanguage: sourceLang as any,
      targetLanguage: targetLang as any
    })

    return result.text
  } catch (err) {
    console.error('MLKit Übersetzung fehlgeschlagen:', err)
    throw err
  }
}
