// src/App.jsx
import { useEffect, useState } from 'react'
import './App.css'

/* useState y useEffect son hooks de React.

useState crea variables de estado que hacen que React re-renderice el componente cuando cambian.

useEffect te permite ejecutar código con efectos secundarios (fetch, subscripciones, timers, etc.) y controlar cuándo se ejecuta.

./App.css importa estilos. */


function App() {
  const [items, setItems] = useState([])       // datos del endpoint
  const [loading, setLoading] = useState(true)  // estado de carga
  const [error, setError] = useState(null)      // estado de error

  const API_URL = 'https://localhost:7273/api/Personas'

  /* el useEffect se ejecuta cuando se monta el componente en este caso el componete App. */
  useEffect(() => {
    // Creamos el controller para poder abortar la petición si hace falta
    const controller = new AbortController()
    const signal = controller.signal

    async function fetchData() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(API_URL, { signal }) // pasamos el signal
        // sirve para poder cancelar (abortar) la petición fetch desde afuera usando un AbortController.
        
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        // Si llegamos acá, la petición no fue abortada -> actualizamos estado
        setItems(Array.isArray(data) ? data : [])
      } catch (err) {
        // Si la petición fue abortada, err.name === 'AbortError'
        if (err.name === 'AbortError') {
          // petición cancelada: no hacemos setError porque no es un "error real"
          console.log('Fetch aborted')
        } else {
          setError(err.message ?? 'Error desconocido')
        }
      } finally {
        // Si fue abortada, es probable que ya no importe, pero está OK poner loading = false
        setLoading(false)
      }
    }

    fetchData()

    // cleanup: si el componente se desmonta, abortamos la petición fetch
    return () => {
      controller.abort()
    }
    /* El cleanup SIEMPRE SE LLAMA
    Así funciona React.
    Pero abortar solo hace efecto si el fetch sigue en curso.
    Si la petición ya terminó, abort() no hace nada. 
    ejemplo:
    Arranca el componente → se ejecuta el useEffect → empieza un fetch que tarda 4 segundos.
    A los 2 segundos, el usuario navega a otra página → <App /> se desmonta.
    React ejecuta el cleanup:*/
    
  }, [API_URL]) // si cambia API_URL o mejor dicho dependencia, se ejecuta el cleanup, esto asegura que el useeffect se ejecuta de nuevo desde cero.

  return (
    <div style={{ padding: 20 }}>
      <h1>Usuarios</h1>

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {!loading && !error && (
        <table className='tabla'>
          <thead>
            <tr>
              <th>id</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>DNI</th>
              <th>Edad</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr><td colSpan="5">No hay datos</td></tr>
            ) : (
              items.map((u) => (
                <tr key={u.id ?? u.Id ?? u.dni ?? Math.random()}>
                  <td>{u.id ?? u.Id}</td>
                  <td>{u.nombre ?? u.Nombre ?? u.firstName}</td>
                  <td>{u.apellido ?? u.Apellido ?? u.lastName}</td>
                  <td>{u.dni ?? u.DNI ?? u.documento}</td>
                  <td>{u.edad ?? u.Edad ?? u.age}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App
