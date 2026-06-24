import { useState, Fragment } from 'react';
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
  const [clearDialogOpen, setClearDialogOpen] = useState(false);

  const handleClearClick = () => setClearDialogOpen(true);
  const handleClearCancel = () => setClearDialogOpen(false);
  const handleClearConfirm = () => {
    onClear();
    setClearDialogOpen(false);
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
    <Fragment>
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

      </Paper>

      <Dialog
        open={clearDialogOpen}
        onClose={handleClearCancel}
        aria-labelledby="clear-dialog-title"
        aria-describedby="clear-dialog-description"
      >
        <DialogTitle id="clear-dialog-title">Clear this frame?</DialogTitle>
        <DialogContent>
          <DialogContentText id="clear-dialog-description">
            This will permanently remove all elements from the current frame for everyone. This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClearCancel} autoFocus color="primary">
            Cancel
          </Button>
          <Button onClick={handleClearConfirm} color="error" variant="contained" aria-label="Confirm clear frame">
            Clear Frame
          </Button>
        </DialogActions>
      </Dialog>
    </Fragment>
  );
};

export default Toolbar;
