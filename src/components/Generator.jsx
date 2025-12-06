import { useState } from 'react'
import { toast } from '../assets/toast.js'

export function Generator() {
  const [passwordLenth, setPasswordLength] = useState(parseInt('6'))
  const [textAreaValue, setTextAreaValue] = useState('')
  const [isButtonCopyToClipboardDisplayed, setButtonCopyToClipboard] = useState(false)

  const handleLengthChange = (event) => {
    setPasswordLength(event.target.value)
  }

  const hanldeGeneratePassword = () => {
    const characters = 'abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>/?';
    let password = ''

    for (let i = 0; i < passwordLenth; i++) {
      password += characters.charAt(Math.floor(Math.random() * characters.length))
    }
    setTextAreaValue(password)
    setButtonCopyToClipboard(true)
  }

  const handleCopyToClipboard = () => {
    if (!navigator.clipboard) return toast.fire({ title: 'Tu navegador no soporta la API de Portapapeles, visita la documentación de MDN para más información', })
    navigator.clipboard.writeText(textAreaValue)
    toast.fire({ title: 'Texto copiado al portapapeles' })
  }

  return (
    <div className='wrapper'>
      <textarea onClick={handleCopyToClipboard} readOnly value={textAreaValue} placeholder='Tu contraseña se muestra aquí'></textarea>

      <p>Elige la longitud que prefieras</p>

      <div className="select_wrapper">
        <select onChange={handleLengthChange}>
          <option defaultChecked value="6">6 caracteres</option>
          <option value="8">8 caracteres</option>
          <option value="12">12 caracteres</option>
          <option value="16">16 caracteres</option>
          <option value="20">20 caracteres</option>
          <option value="24">24 caracteres</option>
          <option value="30">30 caracteres</option>
        </select>
      </div>

      <div className="buttons_wrapper">
        <button onClick={hanldeGeneratePassword}>Generar contraseña</button>
        {isButtonCopyToClipboardDisplayed && <button onClick={handleCopyToClipboard}>Copiar al portapapeles</button>}
      </div>

    </div>

  )
}