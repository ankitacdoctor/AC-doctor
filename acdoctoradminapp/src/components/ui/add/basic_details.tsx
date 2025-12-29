import { Grid, InputAdornment, TextField, Typography } from '@mui/material';
import { FormChangeEvent, TechnicianData } from './technicianModal';
import { DateField } from '../../../pages/Booking/Details';
import { ImageUpload } from '../../atoms/UploadImage';
import { RadioButtonGroup } from '../../molecules/RadioGroup';

interface BasicFormProps {
  formData: TechnicianData;
  handleChange: (e: FormChangeEvent) => void;
  onImageChange: (url: string) => void;
  onRemoveImage: () => void;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
export const BasicForm: React.FC<BasicFormProps> = ({
  formData,
  handleChange,
  onImageChange,
  onRemoveImage,
  setIsLoading,
}) => {
  return (
    <>
      <Grid container spacing={3}>
        <Grid item xs={6}>
          <Typography gutterBottom>
            {' '}
            Full Name <span style={{ color: '#E31E25' }}>*</span>
          </Typography>
          <TextField
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            required
            sx={{
              backgroundColor: '#222',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
        </Grid>
        <Grid item xs={6}>
          <Typography gutterBottom>
            {' '}
            Contact Number <span style={{ color: '#E31E25' }}>*</span>
          </Typography>
          <TextField
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            fullWidth
            required
            inputProps={{ maxLength: 10, pattern: '[0-9]*' }}
            sx={{
              backgroundColor: '#222',
              borderRadius: '8px',
              color: '#fff',
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">+91</InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={6}>
          <Typography gutterBottom>Email Address</Typography>
          <TextField
            name="email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            sx={{
              backgroundColor: '#222',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
        </Grid>
        <Grid item xs={6}>
          <Typography gutterBottom>
            Date of Birth <span style={{ color: '#E31E25' }}>*</span>
          </Typography>
          <DateField
            name="dob"
            type="date"
            value={
              formData?.dob && !isNaN(new Date(formData.dob).getTime())
                ? new Date(formData.dob).toISOString().split('T')[0]
                : ''
            }
            onChange={handleChange}
            InputLabelProps={{
              shrink: true,
            }}
            fullWidth
            variant="outlined"
          />
        </Grid>
        <Grid item xs={6}>
          <Typography gutterBottom>
            Type of Technician <span style={{ color: '#E31E25' }}>*</span>
          </Typography>
          <RadioButtonGroup
            name="type"
            value={formData.type}
            options={['ACD', 'FC']}
            onChange={handleChange}
          />
        </Grid>{' '}
        <Grid item xs={6}>
          <Typography gutterBottom>Joining Date</Typography>

          <DateField
            name="joiningDate"
            type="date"
            value={
              formData?.joiningDate &&
              !isNaN(new Date(formData.joiningDate).getTime())
                ? new Date(formData.joiningDate).toISOString().split('T')[0]
                : ''
            }
            onChange={handleChange}
            InputLabelProps={{
              shrink: true,
            }}
            fullWidth
            variant="outlined"
          />
        </Grid>
        <Grid item xs={6} lg={6} md={6}>
          <Typography gutterBottom>Technician Photo</Typography>
          <ImageUpload
            imageUrl={formData.image}
            onChange={onImageChange}
            onRemove={onRemoveImage}
            setLoader={setIsLoading}
            uploadLabel="Upload Photo"
            fileId="technician-image-upload"
            type="profile"
            disabled={false}
            folderType={5}
          />
        </Grid>
        <Grid item xs={6}>
          <Typography gutterBottom mt={1}>
            {' '}
            Secondary Contact Number
          </Typography>
          <TextField
            name="secondaryContactNumber"
            value={formData.secondaryContactNumber}
            onChange={handleChange}
            fullWidth
            required
            inputProps={{ maxLength: 10, pattern: '[0-9]*' }}
            sx={{
              backgroundColor: '#222',
              borderRadius: '8px',
              color: '#fff',
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">+91</InputAdornment>
              ),
            }}
          />
        </Grid>{' '}
      </Grid>
    </>
  );
};
