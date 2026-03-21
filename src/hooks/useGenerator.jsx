import { useState } from 'react'
import { toast } from '../mixins/toast.js'

export function useGenerator() {
  const [passwordLength, setPasswordLength] = useState(parseInt('6'))
  const [textAreaValue, setTextAreaValue] = useState('')
  const [isButtonCopyToClipboard, setButtonCopyToClipboard] = useState(false)

  const handleLengthChange = (event) => {
    setPasswordLength(event.target.value)
  }

  const handleGeneratePassword = () => {
    const characters = 'abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>/?'
    let password = ''

    for (let i = 0; i < passwordLength; i++) {
      const array = new Uint32Array(1);
      crypto.getRandomValues(array)

      password += characters[array[0] % characters.length];
    }

    setTextAreaValue(password)
    setButtonCopyToClipboard(true)
  }

  const handleCopyToClipboard = async () => {
    if (textAreaValue === '') return toast.fire({ title: 'Genera una contraseña para poder copiarla' })
    if (!navigator.clipboard) return toast.fire({ title: 'Tu navegador no soporta la API de Portapapeles, visita la documentación de MDN para más información' })

    await navigator.clipboard.writeText(textAreaValue)
    toast.fire({ title: 'Texto copiado al portapapeles' })
  }

  return {
    isButtonCopyToClipboard,
    textAreaValue,
    handleLengthChange,
    handleGeneratePassword,
    handleCopyToClipboard
  }
}

