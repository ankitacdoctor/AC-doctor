import {
  Button,
  Card,
  Grid,
  TextField,
  MenuItem,
  Select,
  Typography,
  Box,
} from '@mui/material';
import { useState } from 'react';

const ProblemReportForm: React.FC<{
  existingDetails: {
    problem: string;
    comments: string;
  };
  onUpdate: (problem: string, comments: string) => void;
  setCurrDirty: React.Dispatch<React.SetStateAction<any>>;
}> = ({ existingDetails, onUpdate, setCurrDirty }) => {
  const [problem, setProblem] = useState<string>(existingDetails.problem || '');
  const [comments, setComments] = useState<string>(
    existingDetails.comments || ''
  );

  const handleSave = () => {
    onUpdate(problem, comments);
    setCurrDirty(null);
  };

  const otherIssues: string[] = [
    'Water leakage',
    'Noise problem',
    'Gas top-up',
    'PCB fault',
    'Remote fault',
    'Fan/Blower fault',
    'Fan motor',
    'Outdoor fan fault',
    'Outdoor fan blade fault',
    'Outdoor fan motor fault',
    'Others',
  ];

  return (
    <Card sx={{ backgroundColor: '#1C1C1C', p: 3, borderRadius: 2 }}>
      <Grid container spacing={2}>
        {/* Problem Selection */}
        <Grid item xs={12}>
          <Typography variant="h6" sx={{ color: 'white', mb: 1 }}>
            Select Problem
          </Typography>
          <Select
            fullWidth
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            variant="outlined"
            sx={{ borderRadius: 1 }}
          >
            {otherIssues.map((issue) => (
              <MenuItem key={issue} value={issue}>
                {issue}
              </MenuItem>
            ))}
          </Select>
        </Grid>

        {/* Comments TextArea */}
        <Grid item xs={12}>
          <Typography variant="h6" sx={{ color: 'white', mb: 1 }}>
            Comments
          </Typography>
          <TextField
            multiline
            fullWidth
            rows={3}
            variant="outlined"
            value={comments}
            placeholder="Type here.."
            onChange={(e) => setComments(e.target.value)}
            sx={{ borderRadius: 1 }}
          />
        </Grid>

        {/* Save Button */}
        <Grid item xs={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSave}
            sx={{
              mt: 2,
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 'bold',
              backgroundColor: '#d32f2f',
            }}
            fullWidth
          >
            Done
          </Button>
        </Grid>
      </Grid>
    </Card>
  );
};

export { ProblemReportForm };
