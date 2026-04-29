import { useEffect, useState } from 'react'

// importando los módulos de firebase
import appFirebase from './credenciales'
import { getAuth, onAuthStateChanged } from 'firebase/auth'

// importando nuestros componentes
import Login from './components/Login'
import Home from './components/Home'

import './App.css'

const auth = getAuth(appFirebase)

function App() {
  const [usuario, setUsuario] = useState(null)
  const [tema, setTema] = useState('light');
  const cambiarTema = () => {
    setTema(tema === 'light' ? 'dark' : 'light');
};


 useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usuarioFirebase) => {
      if (usuarioFirebase) {
        setUsuario(usuarioFirebase)
      } else {
        setUsuario(null)
      }
    })

    return () => unsubscribe()
  }, [])

  return (
    /* Agregamos el atributo de Bootstrap y una clase para que ocupe toda la pantalla */
    <div data-bs-theme={tema} className="min-vh-100 bg-body"> 
      
      {/* Botón para cambiar el modo (puedes moverlo donde gustes) */}
      <div className="p-3 text-end">
        <button onClick={cambiarTema} className="btn btn-outline-secondary">
          {tema === 'light' ? 'Modo Oscuro 🌙' : 'Modo Claro ☀️'}
        </button>
      </div>
      <div>
        {usuario ? <Home correoUsuario={usuario.email} /> : <Login />}
      </div>
    </div>
  )
}

export default App