import { useState } from 'react'
import AppRoutes from './routes.jsx'
import useAuth from '../core/hooks/useAuth.js'
import { useWebSocket } from '../services/websocket.jsx'
import { registrarLigaClub } from '../services/ligasClub.js'

function App() {
	const {
		token,
		userId,
		clubId,
		cerrarSesion: limpiarSesion,
	} = useAuth()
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

	const [pantalla, setPantalla] = useState(() => {
		const tieneSesion = token && userId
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
		limpiarSesion()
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