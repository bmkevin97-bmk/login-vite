import React, { useState } from 'react'
import Imagen from '../assets/login-concept.avif'
import ImagenProfile from '../assets/icon design vector.jpg'

import appFirebase from '../credenciales'
import {getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword} from 'firebase/auth'
const auth = getAuth(appFirebase)

const Login = () => {

      const[registrado, setRegistrado] = useState(false)
      
      const functAutenticacion = async (e) =>{
           e.preventDefault();
           const correo = e.target.email.value;
           const contraseña = e.target.password.value;
           console.log(correo)

           if(registrado) {
           try {
             await createUserWithEmailAndPassword(auth, correo, contraseña)
           } catch (error) {
            alert("Asegurese que la contraseña tenga más de 8 carecteres")
           }
           }
           else{
             try {
                  await signInWithEmailAndPassword(auth, correo, contraseña)
             } catch (error) {
               alert("El correo o la contraseña son incorrectos")
             }
              
           }
      }
  return (
    <div className='container'>
       <div className="row">

        {/*columna más pequeña formulario*/}
            <div className="col-md-4">
               <div className="padre">
                  <div className="card card-body shadow-lg">
                     <img src={ImagenProfile} alt="" className='estilo-profile'/>
                   <form onSubmit={functAutenticacion}>
                        <input type="text" placeholder='Ingresar Email' className='cajatexto' id="email"/>
                        <input type="password" placeholder='Ingresar contraseña' className='cajatexto' id="password"/>
                        <button className='btnform'>{registrado ? "Registrate" : "Inicia sesión"}</button>
                    </form>   
                    <h4 className='texto'>{registrado ? "Si ya tienes cuenta" : "Si no tienes cuenta"}<button className='btnswitch' onClick={()=>setRegistrado(!registrado)}>{registrado ? "Inicia sesión" : "Registrate"}</button> </h4>          
                  </div>
               </div>
            </div>

        {/*columna más grande formulario*/}
            <div className="col-md-8">
                <img src={Imagen} alt="" className='tamaño-imagen' />
            </div>
       </div>
    </div>
  )
}
export default Login