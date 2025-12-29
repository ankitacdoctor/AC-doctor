import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { ITechnician } from '../../../utils/entities/interface';
import { capitalizeWords, formatDate } from '../../../utils/helper';
import { Edit, DomainVerification } from '@mui/icons-material';
import SideDrawer from '../../../components/atoms/Drawer';
import { ManageKYC } from './managekyc';
import {
  TechnicianKycStatus,
  TechnicianStatus,
} from '../../../utils/entities/type';
import { DocumentUpload } from '../../../components/ui/add/document';
import { IconPrimaryButton } from '../../../components/atoms/Button';
import { AddEditTechnicianModal } from '../../../components/ui/add/technicianModal';

interface KycDrawer {
  open: boolean;
  disable: boolean;
  title: string;
}
export const TechnicianCard: React.FC<{
  technician: ITechnician | null;
  onRefresh: () => void;
}> = ({ technician, onRefresh }) => {
  const [isEditModal, setIsEditModal] = useState(false);
  const [uploadDocDrawer, setUploadDocDrawer] = useState<boolean>(false);
  const [isKycDrawerOpen, setKycDrawerOpen] = useState<KycDrawer>({
    open: false,
    disable: false,
    title: '',
  });
  const handleEditModalClose = () => {
    setIsEditModal(false);
  };

  const handleDocumentUpload = (data: any) => {
    console.log('Document Upload Data:', data);
    // You can call your API or update state here
  };

  return (
    <>
      <Card
        sx={{
          flex: 1,
          backgroundColor: 'Stroke',
          color: 'white',
          // p: 1,
          border: '1px solid #444',
        }}
      >
        <SideDrawer
          open={uploadDocDrawer}
          onClose={() => setUploadDocDrawer(false)}
          renderComponent={
            <DocumentUpload
              onClose={() => setUploadDocDrawer(false)}
              onSubmit={handleDocumentUpload}
              onReload={onRefresh}
              technicianId={technician?._id as string}
            />
          }
          renderHeader="Upload New Document"
        />{' '}
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              justifyItems: 'center',
              alignItems: 'center',
              paddingLeft: 1,
              marginBottom: 1,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Basic Detail
            </Typography>
            <Box>
              <IconPrimaryButton
                title="Edit"
                icon={<Edit />}
                onClick={() => setIsEditModal(true)}
                size="small"
              />
            </Box>
          </Box>
          <Box flex={1} pl={1}>
            {technician?.profilePhoto && (
              <img
                src={technician.profilePhoto}
                alt="Technician Profile"
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 10,
                  objectFit: 'cover',
                  marginBottom: 10,
                }}
              />
            )}
          </Box>
          <Grid container spacing={2} flex={4} pl={1}>
            {/* Full Name */}
            <Grid item xs={5}>
              <Typography
                variant="body1"
                sx={{
                  color: '#8A8D91',
                }}
              >
                Full Name
              </Typography>
            </Grid>
            <Grid item xs={7}>
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {technician?.name || 'N/A'}
              </Typography>
            </Grid>

            {/* Email Address */}
            <Grid item xs={5}>
              <Typography
                variant="body1"
                sx={{
                  color: '#8A8D91',
                }}
              >
                Email Address
              </Typography>
            </Grid>
            <Grid item xs={7}>
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {technician?.email || 'N/A'}
              </Typography>
            </Grid>

            {/* Contact Number */}
            <Grid item xs={5}>
              <Typography
                variant="body1"
                sx={{
                  color: '#8A8D91',
                }}
              >
                Contact Number
              </Typography>
            </Grid>
            <Grid item xs={7}>
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {technician?.phoneNumber || 'N/A'}
              </Typography>
            </Grid>

            {/* Date of Birth */}
            <Grid item xs={5}>
              <Typography
                variant="body1"
                sx={{
                  color: '#8A8D91',
                }}
              >
                Date of Birth
              </Typography>
            </Grid>
            <Grid item xs={7}>
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {(technician?.dob && formatDate(technician?.dob)) || 'N/A'}
              </Typography>
            </Grid>
            {/* Position of Technician */}

            {/* Type of Technician */}
            <Grid item xs={5}>
              <Typography
                variant="body1"
                sx={{
                  color: '#8A8D91',
                }}
              >
                Type of Technician
              </Typography>
            </Grid>
            <Grid item xs={7}>
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {technician?.type || 'N/A'}
              </Typography>
            </Grid>

            {/* Joining Date */}
            <Grid item xs={5}>
              <Typography
                variant="body1"
                sx={{
                  color: '#8A8D91',
                }}
              >
                Joining Date
              </Typography>
            </Grid>
            <Grid item xs={7}>
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {(technician?.joiningDate &&
                  formatDate(technician?.joiningDate)) ||
                  'N/A'}
              </Typography>
            </Grid>
            {/* KYC  */}
            <Grid item xs={5}>
              <Typography
                variant="body1"
                sx={{
                  color: '#8A8D91',
                }}
              >
                kyc status
              </Typography>
            </Grid>
            <Grid item xs={7}>
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                }}
              >
                {capitalizeWords(technician?.kycStatus as string).replace(
                  '_',
                  ' '
                ) || 'N/A'}
              </Typography>
            </Grid>
            {/* Uploaded Documents */}
            <Grid item xs={5}>
              <Typography
                variant="body1"
                sx={{
                  color: '#8A8D91',
                }}
              >
                Uploaded Documents
              </Typography>
            </Grid>
            <Grid item xs={7}>
              {technician?.kycDocs?.length ? (
                <Grid container spacing={1}>
                  {technician?.kycDocs.map((doc, index) => (
                    <Grid item key={index}>
                      <img
                        src={doc.url}
                        alt={`KYC Doc ${index + 1}`}
                        style={{
                          width: 75, // reduced width
                          height: 50, // reduced height to maintain aspect ratio
                          objectFit: 'cover',
                          borderRadius: 4,
                          // border: '1px solid #ddd',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                  }}
                >
                  No documents uploaded.
                </Typography>
              )}
            </Grid>
          </Grid>
          {/* </Box> */}
        </CardContent>{' '}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2, mb: 1 }}>
          {' '}
          <Button
            variant="contained"
            color="inherit"
            onClick={() =>
              setKycDrawerOpen({
                open: true,
                disable: false,
                title: 'Manage Kyc',
              })
            }
            startIcon={<DomainVerification />}
            sx={{ textTransform: 'none', mr: 2 }}
          >
            Manage Kyc
          </Button>
        </Box>
        <SideDrawer
          renderHeader={isKycDrawerOpen.title || 'Closing'}
          size="md"
          renderComponent={
            <ManageKYC
              document={technician?.kycDocs || []}
              kycStatus={technician?.kycStatus as TechnicianKycStatus}
              status={technician?.status as TechnicianStatus}
              disable={isKycDrawerOpen.disable}
              technicianId={technician ? technician._id : ''}
              CompleteProfile={setIsEditModal}
              refreshTechnician={onRefresh}
              onCloseDrawer={() => {
                setKycDrawerOpen({
                  open: false,
                  disable: false,
                  title: '',
                });
              }}
              onChanges={() => {
                setKycDrawerOpen({
                  open: false,
                  disable: false,
                  title: '',
                });
                onRefresh();
              }}
            />
          }
          open={isKycDrawerOpen?.open}
          onClose={() => {
            setKycDrawerOpen({
              open: false,
              disable: false,
              title: '',
            });
          }}
        />
      </Card>

      {isEditModal && (
        <AddEditTechnicianModal
          open={isEditModal}
          onClose={handleEditModalClose}
          onSaved={onRefresh}
          technician={technician}
          action={'EDBAS'}
        />
      )}
    </>
  );
};
