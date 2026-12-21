import { useState } from 'react'
import Registro from '../pages/Registro.jsx'
import ExploradorLigas from '../pages/ExploradorLigas.jsx'
import MiClub from '../pages/MiClub.jsx'
import CrearClub from '../pages/CrearClub.jsx'
import Login from '../pages/Login.jsx'
import Amistosos from '../pages/Amistosos.jsx'
import PartidosEnVivo from '../pages/PartidosEnVivo.jsx'
import CanchaAmistoso from '../pages/CanchaAmistoso.jsx'
import ReenviarVerificacion from '../pages/ReenviarVerificacion.jsx'
import VerificacionEmail from '../pages/VerificacionEmail.jsx'

const RUTAS_ESPECIALES = ['/verificacion', '/reenviar-verificacion']

function AppRoutes({
	pantalla,
	cambiarPantalla,
	cerrarSesion,
	ligaActiva,
	irAlLobby,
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
}) {
	const [rutaEspecial, setRutaEspecial] = useState(() => (
		RUTAS_ESPECIALES.includes(window.location.pathname)
			? window.location.pathname
			: null
	))

	const navegar = (nuevaPantalla) => {
		if (rutaEspecial) {
			window.history.replaceState({}, '', '/')
			setRutaEspecial(null)
		}

		cambiarPantalla(nuevaPantalla)
	}

	if (rutaEspecial === '/verificacion') {
		return <VerificacionEmail cambiarPantalla={navegar} />
	}

	if (rutaEspecial === '/reenviar-verificacion') {
		return <ReenviarVerificacion cambiarPantalla={navegar} />
	}

	if (
		estadoPartido
		&& partidoVisible
		&& pantalla !== 'login'
		&& pantalla !== 'partidos-en-vivo'
	) {
		return (
			<div className="fixed inset-0 z-50 overflow-y-auto">
				<CanchaAmistoso
					estado={estadoPartido}
					finalizado={partidoFinalizado}
					pausado={partidoPausado}
					cambiarPantalla={navegar}
					onFinalizar={finalizarPartido}
					convocatoriaPartido={convocatoriaPartido}
					jugadoresPartido={jugadoresPartido}
					comportamientosPartido={comportamientosPartido}
					onSolicitarCambio={solicitarCambioPartido}
					onCambiarComportamiento={cambiarComportamientoPartido}
				/>
			</div>
		)
	}

	switch (pantalla) {
		case 'login':
			return <Login cambiarPantalla={navegar} />

		case 'reenviar-verificacion':
			return <ReenviarVerificacion cambiarPantalla={navegar} />

		case 'CrearClub':
			return (
				<CrearClub
					cambiarPantalla={navegar}
					cerrarSesion={cerrarSesion}
				/>
			)

		case 'mi-club':
			return (
				<MiClub
					cambiarPantalla={navegar}
					cerrarSesion={cerrarSesion}
				/>
			)

		case 'amistosos':
			return (
				<Amistosos
					cambiarPantalla={navegar}
					cerrarSesion={cerrarSesion}
				/>
			)

		case 'ligas':
		case 'lobby':
			return (
				<ExploradorLigas
					irAlLobby={irAlLobby}
					ligaActiva={ligaActiva}
					irALogin={() => navegar('login')}
					cambiarPantalla={navegar}
					cerrarSesion={cerrarSesion}
				/>
			)

		case 'partidos-en-vivo':
			return (
				<PartidosEnVivo
					cambiarPantalla={navegar}
					cerrarSesion={cerrarSesion}
				/>
			)

		default:
			return <Registro cambiarPantalla={navegar} />
	}
}

export default AppRoutes