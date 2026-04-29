import React from 'react' 
import appFirebase from '../credenciales'
import { getAuth, signOut } from 'firebase/auth'
const auth = getAuth(appFirebase)

const Home = ({correoUsuario}) => {
  return (
    <div className='text-center'>
        <h2>Bienvenido {correoUsuario}</h2>
        <button className='btn btn-primary' onClick={()=>signOut(auth)}>
          Logout
        </button>
    </div>
  )
}

export default Home