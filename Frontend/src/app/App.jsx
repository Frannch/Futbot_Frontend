import { useState } from 'react'
import AppRoutes from './routes.jsx'
import { useWebSocket } from '../services/websocket.jsx'
import { registrarLigaClub } from '../services/ligasClub.js'

function App() {
	const {
		desconectarWebSocket,
		estadoPartido,
		partidoVisible,
		partidoFinalizado,
		partidoPausado,
		finalizarPartido,
		convocatoriaPartido,
		jugadoresPartido,
		comportamientosPartido,
		solicitarCambioPartido,
		cambiarComportamientoPartido,
	} = useWebSocket()
	// const { desconectarWebSocket } = useWebSocket()

	const [pantalla, setPantalla] = useState(() => {
		const tieneSesion = localStorage.getItem('token') && localStorage.getItem('userId')
		const clubId = localStorage.getItem('clubId')
		const pantallaGuardada = localStorage.getItem('pantallaActual')
		return tieneSesion
			? clubId || pantallaGuardada === 'miClub'
				? 'mi-club'
				: pantallaGuardada || 'login'
			: 'login'
	})
	//Liga a la que entramos despues de crearla
	const [ligaActiva, setLigaActiva] = useState(null)
	const irAlLobby = (id, nombre, esCreador = false, cantidadEquipos = null) => {
		registrarLigaClub(id, nombre, undefined, esCreador)
		setLigaActiva({
			id,
			nombre,
			clubes: [],
			cuposOcupados: 0,
			fechas: [],
			esCreador,
			cantidadEquipos,
		})
		cambiarPantalla('lobby')
	}

	const cerrarSesion = () => {
		desconectarWebSocket()
		localStorage.removeItem('token')
		localStorage.removeItem('userId')
		localStorage.removeItem('clubId')
		localStorage.removeItem('pantallaActual')
		setPantalla('login')
	}

	const cambiarPantalla = (nuevaPantalla) => {
		if (nuevaPantalla === 'ligas') {
			setLigaActiva(null)
		}

		setPantalla(nuevaPantalla)

		if (nuevaPantalla === 'login') {
			localStorage.removeItem('pantallaActual')
			return
		}

		localStorage.setItem('pantallaActual', nuevaPantalla)
	}

	return (
		<AppRoutes
			pantalla={pantalla}
			cambiarPantalla={cambiarPantalla}
			cerrarSesion={cerrarSesion}
			ligaActiva={ligaActiva}
			irAlLobby={irAlLobby}
			estadoPartido={estadoPartido}
			partidoVisible={partidoVisible}
			partidoFinalizado={partidoFinalizado}
			partidoPausado={partidoPausado}
			finalizarPartido={finalizarPartido}
			convocatoriaPartido={convocatoriaPartido}
			jugadoresPartido={jugadoresPartido}
			comportamientosPartido={comportamientosPartido}
			solicitarCambioPartido={solicitarCambioPartido}
			cambiarComportamientoPartido={cambiarComportamientoPartido}
		/>
	)
}

export default App