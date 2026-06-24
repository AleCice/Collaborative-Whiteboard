import { useState, useEffect, useRef, useMemo } from 'react';
import { Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Topbar from '../components/Topbar';
import Toolbar from '../components/Toolbar';
import CanvasArea from '../components/CanvasArea';
import { useParams } from 'react-router-dom';
import { useSocket } from '../context/SocketContext';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1a73e8',
    },
    background: {
      default: '#f8f9fa',
    }
  },
  typography: {
    fontFamily: '"Google Sans", Roboto, Arial, sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '8px',
        },
      },
    },
  },
});

const WhiteboardRoom = () => {
  const { roomId } = useParams();
  const socket = useSocket();

  // Throttling refs
  const throttleTimeoutRef = useRef(null);
  const throttleLastArgsRef = useRef(null);

  // State
  const [selectedTool, setSelectedTool] = useState('draw');
  const [pageIndex, setPageIndex] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // We store elements per page: { [pageIndex]: [elements...] }
  const [pagesData, setPagesData] = useState({ 0: [] });

  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Socket setup
  useEffect(() => {
    if (!socket || !roomId) return;

    socket.emit('join-room', roomId);

    socket.on('room-state', (roomState) => {
       // Convert string keys to numbers and ensure format is correct
       const formattedState = {};
       let maxPage = 0;
       Object.keys(roomState).forEach(key => {
          const numKey = Number(key);
          formattedState[numKey] = roomState[key].elements || [];
          if (numKey > maxPage) maxPage = numKey;
       });
       if (Object.keys(formattedState).length === 0) {
           formattedState[0] = [];
       }
       setPagesData(formattedState);
       setTotalPages(Math.max(maxPage + 1, 1));
    });

    socket.on('room-state-updated', ({ pageId, elements }) => {
       setPagesData(prev => ({
           ...prev,
           [pageId]: elements
       }));
    });

    socket.on('page-cleared', ({ pageId }) => {
       setPagesData(prev => ({
           ...prev,
           [pageId]: []
       }));
    });

    return () => {
       socket.off('room-state');
       socket.off('room-state-updated');
       socket.off('page-cleared');
    };
  }, [socket, roomId]);

  // ⚡ Bolt: Throttled WebSocket emit for high-frequency events (e.g., drawing)
  // Reduces network bandwidth and backend CPU usage
  const throttledEmit = useMemo(() => {
    return (socketInstance, currentRoomId, currentPageIndex, nextElements) => {
      throttleLastArgsRef.current = { socketInstance, currentRoomId, currentPageIndex, nextElements };

      if (!throttleTimeoutRef.current) {
        // Leading edge
        socketInstance.emit('update-room-state', {
          roomId: currentRoomId,
          pageId: currentPageIndex,
          elements: nextElements
        });
        throttleLastArgsRef.current = null;

        throttleTimeoutRef.current = setTimeout(() => {
          throttleTimeoutRef.current = null;
          // Trailing edge
          if (throttleLastArgsRef.current) {
            const { socketInstance: s, currentRoomId: r, currentPageIndex: p, nextElements: e } = throttleLastArgsRef.current;
            s.emit('update-room-state', { roomId: r, pageId: p, elements: e });
            throttleLastArgsRef.current = null;
          }
        }, 50);
      }
    };
  }, []);

  // Handle local changes and emit to socket
  const handleElementsChange = (newElementsOrUpdater) => {
     setPagesData(prev => {
        const currentElements = prev[pageIndex] || [];
        const nextElements = typeof newElementsOrUpdater === 'function'
            ? newElementsOrUpdater(currentElements)
            : newElementsOrUpdater;

        const newState = { ...prev, [pageIndex]: nextElements };

        if (socket) {
            throttledEmit(socket, roomId, pageIndex, nextElements);
        }

        return newState;
     });
  };

  // Handlers
  const handleNextPage = () => {
    if (pageIndex === totalPages - 1) {
      const newTotalPages = totalPages + 1;
      setTotalPages(newTotalPages);
      setPagesData(prev => ({ ...prev, [totalPages]: [] }));

      // Notify other users about the new page structure
      if (socket) {
          socket.emit('update-room-state', {
              roomId,
              pageId: totalPages,
              elements: []
          });
      }
    }
    setPageIndex(pageIndex + 1);
  };

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      setPageIndex(pageIndex - 1);
    }
  };

  const handleClear = () => {
    // Cancel any pending throttled emits to prevent ghost data restoration
    if (throttleTimeoutRef.current) {
      clearTimeout(throttleTimeoutRef.current);
      throttleTimeoutRef.current = null;
    }
    throttleLastArgsRef.current = null;

    if (socket) {
        socket.emit('clear-page', { roomId, pageId: pageIndex });
    } else {
        setPagesData(prev => ({ ...prev, [pageIndex]: [] }));
    }
  };

  const currentElements = pagesData[pageIndex] || [];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
        <Topbar
          pageIndex={pageIndex}
          totalPages={totalPages}
          onNextPage={handleNextPage}
          onPrevPage={handlePrevPage}
        />

        <Box sx={{ flexGrow: 1, position: 'relative', mt: '48px' }} ref={containerRef}>
          <Toolbar
            selectedTool={selectedTool}
            setSelectedTool={setSelectedTool}
            onClear={handleClear}
          />

          <Box sx={{ width: '100%', height: '100%', cursor: selectedTool === 'draw' ? 'crosshair' : 'default' }}>
            <CanvasArea
               elements={currentElements}
               setElements={handleElementsChange}
               selectedTool={selectedTool}
               containerWidth={dimensions.width}
               containerHeight={dimensions.height}
            />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default WhiteboardRoom;
