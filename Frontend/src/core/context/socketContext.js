import { createContext, useContext } from 'react';

const SocketContext = createContext(null);

export const useWebSocket = () => useContext(SocketContext);

export default SocketContext;