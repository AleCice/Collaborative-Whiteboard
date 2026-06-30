import { useRef, useState, useEffect } from 'react';
import { Fragment } from 'react';
import { Stage, Layer, Rect, Circle, Text, Path, Image as KonvaImage } from 'react-konva';
import { getStroke } from 'perfect-freehand';

// Helper for perfect-freehand
const getSvgPathFromStroke = (stroke) => {
  if (!stroke.length) return '';

  const d = stroke.reduce(
    (acc, [x0, y0], i, arr) => {
      const [x1, y1] = arr[(i + 1) % arr.length];
      acc.push(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2);
      return acc;
    },
    ['M', ...stroke[0], 'Q']
  );

  d.push('Z');
  return d.join(' ');
};

const URLImage = ({ image }) => {
  const [img, setImg] = useState(null);

  useEffect(() => {
    const i = new window.Image();
    i.src = image.src;
    i.onload = () => {
      setImg(i);
    };
  }, [image.src]);

  return <KonvaImage image={img} x={image.x} y={image.y} width={image.width} height={image.height} draggable />;
};

const CanvasArea = ({ elements, setElements, selectedTool, containerWidth, containerHeight }) => {
  const isDrawing = useRef(false);
  const currentPathId = useRef(null);

  const handlePointerDown = (e) => {
    if (selectedTool !== 'draw' && selectedTool !== 'eraser') return;

    isDrawing.current = true;
    const pos = e.target.getStage().getPointerPosition();

    const newPathId = Date.now().toString();
    currentPathId.current = newPathId;

    const points = [[pos.x, pos.y]];
    const stroke = getStroke(points, {
      size: selectedTool === 'eraser' ? 20 : 6,
      thinning: 0.5,
      smoothing: 0.5,
      streamline: 0.5,
    });
    const pathData = getSvgPathFromStroke(stroke);

    setElements((prev) => [
      ...prev,
      {
        id: newPathId,
        type: 'path',
        points: points,
        pathData: pathData,
        tool: selectedTool, // 'draw' or 'eraser'
      },
    ]);
  };

  const handlePointerMove = (e) => {
    if (!isDrawing.current) return;
    if (selectedTool !== 'draw' && selectedTool !== 'eraser') return;

    const pos = e.target.getStage().getPointerPosition();

    setElements((prev) =>
      prev.map((el) => {
        if (el.id === currentPathId.current) {
          const newPoints = [...el.points, [pos.x, pos.y]];
          const stroke = getStroke(newPoints, {
            size: el.tool === 'eraser' ? 20 : 6,
            thinning: 0.5,
            smoothing: 0.5,
            streamline: 0.5,
          });
          const pathData = getSvgPathFromStroke(stroke);
          return {
            ...el,
            points: newPoints,
            pathData: pathData,
          };
        }
        return el;
      })
    );
  };

  const handlePointerUp = () => {
    isDrawing.current = false;
    currentPathId.current = null;
  };

  const handleStageClick = (e) => {
    if (selectedTool === 'shape') {
      const pos = e.target.getStage().getPointerPosition();
      setElements((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'shape',
          shapeType: 'circle',
          x: pos.x,
          y: pos.y,
          radius: 50,
          fill: '#e8f0fe',
          stroke: '#1a73e8',
          strokeWidth: 2,
        },
      ]);
    } else if (selectedTool === 'text') {
       const pos = e.target.getStage().getPointerPosition();
       const text = prompt("Enter text:");
       if (text) {
         setElements((prev) => [
           ...prev,
           {
             id: Date.now().toString(),
             type: 'text',
             x: pos.x,
             y: pos.y,
             text: text,
             fontSize: 24,
             fill: '#000',
           },
         ]);
       }
    } else if (selectedTool === 'sticky') {
        const pos = e.target.getStage().getPointerPosition();
        const text = prompt("Sticky Note text:");
        if (text) {
            setElements((prev) => [
                ...prev,
                {
                    id: Date.now().toString(),
                    type: 'sticky',
                    x: pos.x,
                    y: pos.y,
                    text: text,
                    width: 150,
                    height: 150,
                    fill: '#fbbc04', // Google Yellow
                }
            ]);
        }
    } else if (selectedTool === 'image') {
        const pos = e.target.getStage().getPointerPosition();
        // For MVP we just ask for an image URL instead of file upload
        const url = prompt("Enter Image URL:");
        if (url) {
            setElements((prev) => [
                ...prev,
                {
                    id: Date.now().toString(),
                    type: 'image',
                    src: url,
                    x: pos.x,
                    y: pos.y,
                    width: 200,
                    height: 200
                }
            ]);
        }
    }
  };

  // Ensure all elements have pathData computed (especially those from socket)
  useEffect(() => {
    const missingPathData = elements.some(el => el.type === 'path' && !el.pathData);
    if (missingPathData) {
      setElements(prev => prev.map(el => {
        if (el.type === 'path' && !el.pathData) {
          const stroke = getStroke(el.points, {
            size: el.tool === 'eraser' ? 20 : 6,
            thinning: 0.5,
            smoothing: 0.5,
            streamline: 0.5,
          });
          return { ...el, pathData: getSvgPathFromStroke(stroke) };
        }
        return el;
      }));
    }
  }, [elements, setElements]);

  return (
    <Stage
      width={containerWidth}
      height={containerHeight}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onClick={handleStageClick}
      style={{ cursor: selectedTool === 'draw' ? 'crosshair' : 'default' }}
    >
      <Layer>
        {elements.map((el) => {
          if (el.type === 'path') {
            // Use cached pathData if available, otherwise compute it as a temporary fallback
            const pathData = el.pathData || (() => {
              const stroke = getStroke(el.points, {
                size: el.tool === 'eraser' ? 20 : 6,
                thinning: 0.5,
                smoothing: 0.5,
                streamline: 0.5,
              });
              return getSvgPathFromStroke(stroke);
            })();
            return (
              <Path
                key={el.id}
                data={pathData}
                fill={el.tool === 'eraser' ? '#f8f9fa' : '#000000'}
                globalCompositeOperation={
                  el.tool === 'eraser' ? 'destination-out' : 'source-over'
                }
              />
            );
          } else if (el.type === 'shape' && el.shapeType === 'circle') {
            return (
              <Circle
                key={el.id}
                x={el.x}
                y={el.y}
                radius={el.radius}
                fill={el.fill}
                stroke={el.stroke}
                strokeWidth={el.strokeWidth}
                draggable={selectedTool === 'select'}
              />
            );
          } else if (el.type === 'text') {
            return (
              <Text
                key={el.id}
                x={el.x}
                y={el.y}
                text={el.text}
                fontSize={el.fontSize}
                fill={el.fill}
                draggable={selectedTool === 'select'}
              />
            );
          } else if (el.type === 'sticky') {
            return (
              <Fragment key={el.id}>
                <Rect
                  x={el.x}
                  y={el.y}
                  width={el.width}
                  height={el.height}
                  fill={el.fill}
                  shadowBlur={5}
                  draggable={selectedTool === 'select'}
                />
                <Text
                  x={el.x + 10}
                  y={el.y + 10}
                  text={el.text}
                  fontSize={16}
                  fill="#000"
                  width={el.width - 20}
                />
              </Fragment>
            );
          } else if (el.type === 'image') {
              return <URLImage key={el.id} image={el} />;
          }
          return null;
        })}
      </Layer>
    </Stage>
  );
};

export default CanvasArea;
