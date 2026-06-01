import { useState } from 'react';
import { Paper, IconButton, Tooltip, Divider, Box, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
import NearMeOutlinedIcon from '@mui/icons-material/NearMeOutlined';
import CreateOutlinedIcon from '@mui/icons-material/CreateOutlined';
import AutoFixHighOutlinedIcon from '@mui/icons-material/AutoFixHighOutlined';
import TitleOutlinedIcon from '@mui/icons-material/TitleOutlined';
import NoteAddOutlinedIcon from '@mui/icons-material/NoteAddOutlined';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import CropSquareOutlinedIcon from '@mui/icons-material/CropSquareOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';

const Toolbar = ({ selectedTool, setSelectedTool, onClear }) => {
  const [openClearDialog, setOpenClearDialog] = useState(false);

  const handleClearClick = () => {
    setOpenClearDialog(true);
  };

  const handleClearConfirm = () => {
    onClear();
    setOpenClearDialog(false);
  };

  const handleClearCancel = () => {
    setOpenClearDialog(false);
  };

  const tools = [
    { id: 'select', icon: <NearMeOutlinedIcon />, label: 'Select' },
    { id: 'draw', icon: <CreateOutlinedIcon />, label: 'Pen' },
    { id: 'eraser', icon: <AutoFixHighOutlinedIcon />, label: 'Eraser' },
    { id: 'sticky', icon: <NoteAddOutlinedIcon />, label: 'Sticky note' },
    { id: 'image', icon: <ImageOutlinedIcon />, label: 'Add image' },
    { id: 'shape', icon: <CropSquareOutlinedIcon />, label: 'Circle/Shape' },
    { id: 'text', icon: <TitleOutlinedIcon />, label: 'Text box' },
  ];

  return (
    <Paper
      elevation={2}
      sx={{
        position: 'fixed',
        left: 16,
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 1,
        borderRadius: 4,
        zIndex: 1000,
        bgcolor: 'white'
      }}
    >
      {tools.map((tool) => (
        <Tooltip title={tool.label} placement="right" key={tool.id}>
          <IconButton
            onClick={() => setSelectedTool(tool.id)}
            aria-label={tool.label}
            aria-pressed={selectedTool === tool.id}
            sx={{
              mb: 0.5,
              bgcolor: selectedTool === tool.id ? '#e8f0fe' : 'transparent',
              color: selectedTool === tool.id ? '#1a73e8' : '#5f6368',
              '&:hover': {
                bgcolor: selectedTool === tool.id ? '#d2e3fc' : '#f1f3f4'
              }
            }}
          >
            {tool.icon}
          </IconButton>
        </Tooltip>
      ))}

      <Box sx={{ width: '80%', my: 1 }}>
        <Divider />
      </Box>

      <Tooltip title="Clear frame" placement="right">
        <IconButton onClick={handleClearClick} aria-label="Clear frame" sx={{ color: '#5f6368', '&:hover': { bgcolor: '#f1f3f4' }}}>
          <DeleteOutlineIcon />
        </IconButton>
      </Tooltip>

      <Dialog
        open={openClearDialog}
        onClose={handleClearCancel}
        aria-labelledby="clear-dialog-title"
        aria-describedby="clear-dialog-description"
      >
        <DialogTitle id="clear-dialog-title">
          {"Clear the entire frame?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="clear-dialog-description">
            Are you sure you want to clear the frame? This action will remove all drawings and elements. This cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClearCancel} color="primary" sx={{ color: '#5f6368' }}>
            Cancel
          </Button>
          <Button onClick={handleClearConfirm} color="primary" autoFocus sx={{ color: '#d32f2f' }}>
            Clear frame
          </Button>
        </DialogActions>
      </Dialog>

    </Paper>
  );
};

export default Toolbar;
