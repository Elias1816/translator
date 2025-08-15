import { Clipboard } from '@capacitor/clipboard'

export const copyText = async (text: string) => {
  await Clipboard.write({ string: text })
}
