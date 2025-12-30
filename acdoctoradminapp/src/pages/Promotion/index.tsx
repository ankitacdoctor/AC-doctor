import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Send as SendIcon,
} from '@mui/icons-material';

interface Promotion {
  id: string;
  title: string;
  description: string;
  type: 'notification' | 'email' | 'sms' | 'banner';
  status: 'active' | 'inactive' | 'scheduled';
  target: 'all' | 'customers' | 'technicians' | 'specific';
  scheduledDate?: string;
  sentDate?: string;
  createdDate: string;
}

const PromotionPage: React.FC = () => {
  const [promotions, setPromotions] = useState<Promotion[]>([
    {
      id: '1',
      title: 'Summer AC Service Offer',
      description: 'Get 20% off on AC servicing this summer',
      type: 'notification',
      status: 'active',
      target: 'all',
      createdDate: '2024-03-15',
      sentDate: '2024-03-16',
    },
    {
      id: '2',
      title: 'New Technician Training',
      description: 'Training session for new technicians',
      type: 'email',
      status: 'scheduled',
      target: 'technicians',
      scheduledDate: '2024-03-20',
      createdDate: '2024-03-10',
    },
    {
      id: '3',
      title: 'Customer Feedback Survey',
      description: 'Please provide your valuable feedback',
      type: 'sms',
      status: 'inactive',
      target: 'customers',
      createdDate: '2024-03-05',
    },
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState<Promotion | null>(
    null
  );
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'notification' as 'notification' | 'email' | 'sms' | 'banner',
    target: 'all' as 'all' | 'customers' | 'technicians' | 'specific',
    scheduledDate: '',
  });

  const handleOpenDialog = (promotion?: Promotion) => {
    if (promotion) {
      setEditingPromotion(promotion);
      setFormData({
        title: promotion.title,
        description: promotion.description,
        type: promotion.type,
        target: promotion.target,
        scheduledDate: promotion.scheduledDate || '',
      });
    } else {
      setEditingPromotion(null);
      setFormData({
        title: '',
        description: '',
        type: 'notification',
        target: 'all',
        scheduledDate: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingPromotion(null);
  };

  const handleSubmit = () => {
    if (editingPromotion) {
      setPromotions(
        promotions.map((p) =>
          p.id === editingPromotion.id
            ? { ...editingPromotion, ...formData }
            : p
        )
      );
    } else {
      const newPromotion: Promotion = {
        id: (promotions.length + 1).toString(),
        ...formData,
        status: formData.scheduledDate ? 'scheduled' : 'active',
        createdDate: new Date().toISOString().split('T')[0],
      };
      setPromotions([...promotions, newPromotion]);
    }
    handleCloseDialog();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this promotion?')) {
      setPromotions(promotions.filter((p) => p.id !== id));
    }
  };

  const handleSendNow = (id: string) => {
    setPromotions(
      promotions.map((p) =>
        p.id === id
          ? {
              ...p,
              status: 'active',
              sentDate: new Date().toISOString().split('T')[0],
            }
          : p
      )
    );
    alert('Promotion sent successfully!');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'error';
      case 'scheduled':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'notification':
        return '🔔';
      case 'email':
        return '📧';
      case 'sms':
        return '📱';
      case 'banner':
        return '🖼️';
      default:
        return '📢';
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
          }}
        >
          <Typography variant="h4" component="h1" gutterBottom>
            Promotions & Notifications
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{
              backgroundColor: '#1976d2',
              '&:hover': { backgroundColor: '#1565c0' },
            }}
          >
            Create Promotion
          </Button>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Total Promotions
                </Typography>
                <Typography variant="h5">{promotions.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Active
                </Typography>
                <Typography variant="h5" color="success.main">
                  {promotions.filter((p) => p.status === 'active').length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Scheduled
                </Typography>
                <Typography variant="h5" color="warning.main">
                  {promotions.filter((p) => p.status === 'scheduled').length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Sent Today
                </Typography>
                <Typography variant="h5">
                  {
                    promotions.filter(
                      (p) =>
                        p.sentDate === new Date().toISOString().split('T')[0]
                    ).length
                  }
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  All Promotions
                </Typography>
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Title</TableCell>
                        <TableCell>Type</TableCell>
                        <TableCell>Target</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Created Date</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {promotions.map((promotion) => (
                        <TableRow key={promotion.id}>
                          <TableCell>
                            <Typography variant="subtitle1">
                              {promotion.title}
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                              {promotion.description}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={<span>{getTypeIcon(promotion.type)}</span>}
                              label={promotion.type.toUpperCase()}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={promotion.target.toUpperCase()}
                              size="small"
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={promotion.status.toUpperCase()}
                              color={getStatusColor(promotion.status) as any}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>{promotion.createdDate}</TableCell>
                          <TableCell>
                            <IconButton
                              size="small"
                              onClick={() => handleOpenDialog(promotion)}
                              color="primary"
                            >
                              <EditIcon />
                            </IconButton>
                            <IconButton
                              size="small"
                              onClick={() => handleDelete(promotion.id)}
                              color="error"
                            >
                              <DeleteIcon />
                            </IconButton>
                            {promotion.status === 'scheduled' && (
                              <IconButton
                                size="small"
                                onClick={() => handleSendNow(promotion.id)}
                                color="success"
                              >
                                <SendIcon />
                              </IconButton>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Dialog
          open={openDialog}
          onClose={handleCloseDialog}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            {editingPromotion ? 'Edit Promotion' : 'Create New Promotion'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ pt: 2 }}>
              <TextField
                fullWidth
                label="Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                margin="normal"
                multiline
                rows={3}
                required
              />
              <FormControl fullWidth margin="normal">
                <InputLabel>Type</InputLabel>
                <Select
                  value={formData.type}
                  label="Type"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      type: e.target.value as
                        | 'notification'
                        | 'email'
                        | 'sms'
                        | 'banner',
                    })
                  }
                >
                  <MenuItem value="notification">Notification</MenuItem>
                  <MenuItem value="email">Email</MenuItem>
                  <MenuItem value="sms">SMS</MenuItem>
                  <MenuItem value="banner">Banner</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth margin="normal">
                <InputLabel>Target Audience</InputLabel>
                <Select
                  value={formData.target}
                  label="Target Audience"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      target: e.target.value as
                        | 'all'
                        | 'customers'
                        | 'technicians'
                        | 'specific',
                    })
                  }
                >
                  <MenuItem value="all">All Users</MenuItem>
                  <MenuItem value="customers">Customers Only</MenuItem>
                  <MenuItem value="technicians">Technicians Only</MenuItem>
                  <MenuItem value="specific">Specific Users</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Schedule Date (Optional)"
                type="date"
                value={formData.scheduledDate}
                onChange={(e) =>
                  setFormData({ ...formData, scheduledDate: e.target.value })
                }
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingPromotion ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
};

export default PromotionPage;
