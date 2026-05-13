import { AppBar, Toolbar, Typography, IconButton, Button, Box, Tooltip } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ShareIcon from '@mui/icons-material/Share';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const Topbar = ({ pageIndex, totalPages, onNextPage, onPrevPage }) => {
  return (
    <AppBar position="fixed" color="default" elevation={0} sx={{
      backgroundColor: '#f8f9fa',
      borderBottom: '1px solid #e0e0e0',
      zIndex: (theme) => theme.zIndex.drawer + 1
    }}>
      <Toolbar variant="dense" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

        {/* Left Side: Logo & Title */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            component="img"
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Google_Jamboard_icon.svg/2048px-Google_Jamboard_icon.svg.png"
            alt="Jamboard Logo"
            sx={{ width: 32, height: 32, mr: 1 }}
          />
          <Typography variant="h6" color="textPrimary" sx={{ fontSize: '18px', fontWeight: 500, fontFamily: '"Google Sans", Roboto, sans-serif' }}>
            Untitled jam
          </Typography>
        </Box>

        {/* Center: Frame Selector */}
        <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'white', borderRadius: 2, border: '1px solid #dadce0', px: 1 }}>
          <Tooltip title="Previous frame">
            <span>
              <IconButton size="small" onClick={onPrevPage} disabled={pageIndex === 0} aria-label="Previous frame">
                <ChevronLeftIcon />
              </IconButton>
            </span>
          </Tooltip>
          <Box
            aria-live="polite"
            aria-atomic="true"
            aria-label="Current frame"
            sx={{
              mx: 1,
              px: 2,
              py: 0.5,
              bgcolor: '#e8f0fe',
              borderRadius: 1,
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 500 }} aria-label={`Frame ${pageIndex + 1} of ${totalPages}`}>
              {pageIndex + 1} / {totalPages}
            </Typography>
          </Box>
          <Tooltip title="Next frame">
            <IconButton size="small" onClick={onNextPage} aria-label="Next frame">
              <ChevronRightIcon />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Right Side: Share & Options */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button
            variant="contained"
            disableElevation
            startIcon={<ShareIcon />}
            sx={{
              textTransform: 'none',
              borderRadius: 20,
              bgcolor: '#c2e7ff',
              color: '#001d35',
              fontWeight: 500,
              '&:hover': { bgcolor: '#a8c7fa', boxShadow: 'none' }
            }}
          >
            Share
          </Button>
          <Tooltip title="More options">
            <IconButton aria-label="More options">
              <MoreVertIcon />
            </IconButton>
          </Tooltip>
          <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: '#9c27b0', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', ml: 1, fontSize: 14, fontWeight: 'bold' }}>
            U
          </Box>
        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
