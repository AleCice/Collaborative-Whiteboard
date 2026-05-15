import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        let isMounted = true;
        // Connect to the backend
        // Use window.location.hostname or an env var. For this MVP we will hardcode localhost:3001
        // In a real environment, it would be the server url
        const newSocket = io('http://localhost:3001');

        // Wait for the socket to connect before setting the state to avoid synchronous state update in effect
        newSocket.on('connect', () => {
            if (isMounted) {
                setSocket(newSocket);
            }
        });

        return () => {
            isMounted = false;
            newSocket.close();
        };
    }, []);

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
};

export const useSocket = () => {
    return useContext(SocketContext);
};
