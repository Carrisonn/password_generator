import { useGenerator } from '../hooks/useGenerator.jsx'

export function Generator() {
  const {
    handleCopyToClipboard,
    handleLengthChange,
    handleGeneratePassword,
    textAreaValue,
    isButtonCopyToClipboard
  } = useGenerator()

  return (
    <div className='wrapper'>
      <textarea
        onClick={handleCopyToClipboard}
        value={textAreaValue}
        placeholder='Tu contraseña se muestra aquí'
        readOnly
      // rows={3} firefox que no soporta la propiedad field-sizing de css que hace que un input sea responsive 
      // al texto, entonces una opción es definir las filas para que sea más grande y no muestre un
      // scroll dentro del textarea que queda muy feo
      >
      </textarea>

      <div className='container'>
        <div className="select_wrapper">
          <select onChange={handleLengthChange}>
            <option defaultChecked value="6">6 caracteres</option>
            <option value="8">8 caracteres</option>
            <option value="12">12 caracteres</option>
            <option value="16">16 caracteres</option>
            <option value="20">20 caracteres</option>
            <option value="24">24 caracteres</option>
            <option value="30">30 caracteres</option>
            <option value="34">34 caracteres</option>
            <option value="40">40 caracteres</option>
            <option value="44">44 caracteres</option>
            <option value="50">50 caracteres</option>
          </select>
          <p>Elige la longitud que prefieras</p>
        </div>

        <div className="buttons_wrapper">
          <button onClick={handleGeneratePassword}>Generar contraseña</button>
          {isButtonCopyToClipboard && <button onClick={handleCopyToClipboard}>Copiar al portapapeles</button>}
        </div>
      </div>
    </div>
  )
}