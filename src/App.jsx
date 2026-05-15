import { useState, useEffect, useCallback } from 'react'
import Cards from './components/Cards'
import './App.css'
const BASE_URL = 'https://jsonplaceholder.typicode.com/todos/';

function App() {
  const [personInfo, setInfo] = useState([])
  const [texto, setTexto] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // ✅ Función estable para cargar datos
  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const ids = Array.from({ length: 30 }, (_, i) => i + 1)
      const results = await Promise.all(
        ids.map(id =>
          fetch(`${BASE_URL}${id}`).then(r => {
            if (!r.ok) throw new Error(`Error al cargar ID: ${id}`)
            return r.json()
          })
        )
      )
      setInfo(results)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  // ✅ Filtrado inteligente con tu diseño
  const resultados = personInfo.filter(e => {
    const busqueda = texto.trim().toLowerCase()
    return (
      e.title.toLowerCase().includes(busqueda) ||
      e.id.toString().includes(busqueda) ||
      String(e.completed).includes(busqueda)
    )
  })

  return (
    <div className="w-full max-w-2xl mx-auto pt-10 px-4">
      {/* Título */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
          Buscador de Tareas
        </h1>
        <p className="text-slate-500">Encuentra perfiles, desarrolladores o tareas en segundos.</p>
      </div>


      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-300"></div>
        
        <div className="relative flex items-center bg-white rounded-2xl shadow-sm border border-slate-200">
          <div className="pl-5 text-slate-400">
            
          </div>

          <input 
            type="text" 
            placeholder="Escribe un título, ID o estado..." 
            className="w-full py-5 px-5 bg-transparent text-slate-700 outline-none placeholder:text-slate-400 text-lg font-light"
            onChange={(e) => setTexto(e.target.value)}
          />
        </div>
      </div>


      <div className="mt-2 mb-6">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">
          Sugerencias: título · id · true · false
        </span>
      </div>


      <div className="mt-4 px-2">
        <div className="flex justify-between items-center mb-4">
            <span className="text-slate-900 font-semibold">Resultados</span>
            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                {resultados.length} encontrados
            </span>
        </div>


        {loading ? (
            <div className="text-center py-10 text-slate-400 animate-pulse">Cargando tareas...</div>
        ) : error ? (
            <div className="text-center py-10 text-red-500 bg-red-50 rounded-xl border border-red-100">{error}</div>
        ) : (
          <ul className="flex flex-col gap-4">
            {resultados.length > 0 ? (
              resultados.map((e) => (
                <li key={e.id} className="transition-all duration-300">
                  <Cards informacion={e} />
                </li>
              ))
            ) : (
              <p className="text-center text-slate-400 py-10">No se encontraron coincidencias, papu. 🕵️‍♂️</p>
            )}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App