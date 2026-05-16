import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => {
    return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        // Connect to the backend
        // Use window.location.hostname or an env var. For this MVP we will hardcode localhost:3001
        // In a real environment, it would be the server url
        const newSocket = io('http://localhost:3001');

        // ⚡ Ensure state update happens asynchronously to avoid React warnings
        setTimeout(() => setSocket(newSocket), 0);

        return () => newSocket.close();
    }, []);

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
};
