import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  SelectChangeEvent,
  Typography,
} from '@mui/material';
import useSnackbar from '../../../hooks/useSnackbar';
import {
  ITechnician,
  ProfessionalSkill,
} from '../../../utils/entities/interface';
import { Close } from '@mui/icons-material';
import { PrimaryButton, SecondaryButton } from '../../atoms/Button';
import React, { ChangeEvent, useEffect, useState } from 'react';
import {
  TechnicianPosition,
  TechnicianType,
} from '../../../utils/entities/type';
import {
  CreateTechnician,
  EditTechnician,
  UpdateProfessionalDetails,
} from '../../../services/technician';
import { ProfessionalForm } from './prof_details';
import { BasicForm } from './basic_details';

interface TechnicianAddEditProps {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  technician?: ITechnician | null;
  action: 'EDBAS' | 'EDPRO' | 'ADNEW';
  technicianId?: string;
}

export interface TechnicianData {
  name: string;
  phone: string;
  email: string;
  image: string | null;
  joiningDate: Date | null;
  dob: Date | null;
  type: TechnicianType;
  secondaryContactNumber: string;
  position: TechnicianPosition;
  exp: string;
}

export type FormChangeEvent =
  | ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  | SelectChangeEvent<string>;

export const AddEditTechnicianModal = ({
  open,
  onClose,
  onSaved,
  technician,
  technicianId,
  action,
}: TechnicianAddEditProps) => {
  const { showSnackbar, SnackbarComponent } = useSnackbar();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const steps = ['Basic Detail', 'Professional Detail'];
  const [professionalSkills, setProfessionalSkills] = useState<
    ProfessionalSkill[]
  >([
    { acType: 'Split', service: false, repair: false, install: false },
    { acType: 'Window', service: false, repair: false, install: false },
    { acType: 'Cassette', service: false, repair: false, install: false },
    { acType: 'Concealed', service: false, repair: false, install: false },
    { acType: 'VRV/VRF', service: false, repair: false, install: false },
    { acType: 'Ducted', service: false, repair: false, install: false },
    { acType: 'Tower', service: false, repair: false, install: false },
  ]);

  const [formData, setFormData] = useState<TechnicianData>({
    name: technician?.name || '',
    phone: technician?.phoneNumber || '',
    email: technician?.email || '',
    image: technician?.profilePhoto || null,
    joiningDate: technician?.joiningDate
      ? new Date(technician.joiningDate)
      : null,
    dob: technician?.dob ? new Date(technician.dob) : null,
    type: technician?.type || 'ACD',
    secondaryContactNumber: technician?.secondaryContactNumber || '',
    position: technician?.position || 'TBA',
    exp: technician?.experience || '',
  });

  useEffect(() => {
    if (technician && technician.professionalSkills) {
      const normalizedSkills: ProfessionalSkill[] = [
        'Split',
        'Window',
        'Cassette',
        'Concealed',
        'VRV/VRF',
        'Ducted',
        'Tower',
      ].map((type) => {
        const skill = technician.professionalSkills.find(
          (s: ProfessionalSkill) =>
            s.acType.toLowerCase() === type.toLowerCase()
        );
        return {
          acType: type,
          service: skill?.service || false,
          repair: skill?.repair || false,
          install: skill?.install || false,
        };
      });
      setProfessionalSkills(normalizedSkills);
    }
  }, [technician, technicianId]);

  useEffect(() => {
    if (!open) return; // only run when modal is actually open

    if (action === 'EDBAS') {
      setActiveStep(0);
    } else if (action === 'EDPRO') {
      setActiveStep(1);
    } else {
      setActiveStep(0);
    }

    setIsEditMode(action === 'EDBAS' || action === 'EDPRO');
  }, [action, open]); // Re-run when modal opens or action changes

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'dob' || name === 'joiningDate' ? new Date(value) : value,
    }));
  };

  const handleImageChange = (url: string) => {
    setFormData({ ...formData, image: url });
  };

  const handleRemoveImage = () => {
    setFormData({ ...formData, image: null });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const requiredFields: { field: keyof typeof formData; name: string }[] =
      isEditMode
        ? [
            { field: 'name', name: 'Technician Name' },
            { field: 'phone', name: 'Contact Number' },
            { field: 'type', name: 'Type' },
            { field: 'position', name: 'Position' },
            { field: 'dob', name: 'Date of Birth' },
          ]
        : [
            { field: 'name', name: 'Technician Name' },
            { field: 'phone', name: 'Contact Number' },
            { field: 'type', name: 'Type' },
            { field: 'position', name: 'Position' },
            { field: 'exp', name: 'Experience' },
            { field: 'dob', name: 'Date of Birth' },
          ];

    if (isEditMode && formData.name == 'UNSET') {
      setIsLoading(false);
      showSnackbar(`Kindly update the technician name`, 'error');
      return;
    }
    if (isEditMode && formData.position == 'TBA') {
      setIsLoading(false);
      showSnackbar(`Kindly update the position of technician`, 'error');
      return;
    }

    // Check for missing fields
    const missingField = requiredFields.find(({ field }) => !formData[field]);

    if (missingField) {
      setIsLoading(false);
      showSnackbar(
        `Kindly fill the required field: ${missingField.name}`,
        'error'
      );
      return;
    }

    try {
      const status =
        isEditMode && technician && technician._id
          ? await EditTechnician({
              technicianId: technician._id,
              name: formData.name,
              email: String(formData.email),
              profilePhoto: formData.image ? String(formData.image) : null,
              joiningDate: formData.joiningDate as Date,
              type: formData.type,
              position: formData.position,
              secondaryContactNumber: formData.secondaryContactNumber,
              dob: formData.dob as Date,
              phoneNumber: formData.phone,
              experience: formData.exp,
            })
          : await CreateTechnician({
              phoneNumber: formData.phone,
              name: formData.name,
              email: String(formData.email),
              profilePhoto: formData.image ? String(formData.image) : null,
              joiningDate: formData.joiningDate as Date,
              dob: formData.dob as Date,
              type: formData.type,
              position: formData.position,
              secondaryContactNumber: formData.secondaryContactNumber,
              experience: formData.exp,
              professionalSkills: Array.isArray(professionalSkills)
                ? professionalSkills
                : [],
            });
      setIsLoading(false);

      if (status == 200 && isEditMode) {
        await showSnackbar('Technician Updated successfully!', 'success');
      } else {
        await showSnackbar('Technician created successfully!', 'success');
      }

      setTimeout(() => {
        onClose();
        resetForm();
        onSaved();
      }, 1500);
    } catch (error: any) {
      setIsLoading(false);
      showSnackbar(`Error: ${error.message}`, 'error');
    }
  };

  console.log('ACTIVESTEP', activeStep);
  const handleNextStep = () => {
    const requiredFields: { field: keyof typeof formData; name: string }[] = [
      { field: 'name', name: 'Technician Name' },
      { field: 'phone', name: 'Contact Number' },
      { field: 'type', name: 'Type' },
      { field: 'dob', name: 'Date of Birth' },
    ];
    const missingField = requiredFields.find(({ field }) => !formData[field]);
    if (missingField) {
      setIsLoading(false);
      showSnackbar(
        `Kindly fill the required field: ${missingField.name}`,
        'error'
      );
      return;
    }
    setActiveStep(1);
  };

  const handleSkillChange = (
    acType: string,
    field: keyof Omit<ProfessionalSkill, 'acType'>,
    value: boolean
  ) => {
    setProfessionalSkills((current) =>
      current.map((skill) =>
        skill.acType === acType ? { ...skill, [field]: value } : skill
      )
    );
  };

  const handleProDetailsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!technicianId) {
      setIsLoading(false);
      showSnackbar('Invalid Technician', 'error');
      return;
    }

    // Validate required professional details fields, e.g. position/exp/skills
    if (!formData.position || formData.position === 'TBA') {
      setIsLoading(false);
      showSnackbar('Kindly select the technician position.', 'error');
      return;
    }
    if (!formData.exp || formData.exp.trim() === '') {
      setIsLoading(false);
      showSnackbar('Kindly fill the experience field.', 'error');
      return;
    }

    // Validate at least one skill is selected
    const validSkills = professionalSkills.some(
      (skill) => skill.service || skill.repair || skill.install
    );
    if (!validSkills) {
      setIsLoading(false);
      showSnackbar('Select at least one skill for any AC type.', 'error');
      return;
    }

    try {
      // Call API to update professional details
      const status = await UpdateProfessionalDetails({
        technicianId,
        professionalSkills,
        position: formData.position,
        exp: formData.exp,
      });

      if (status == 200) {
        showSnackbar('Professional details updated successfully!', 'success');
        setTimeout(() => {
          onClose();
          resetForm();
          onSaved();
        }, 1200);
      }
    } catch (error: any) {
      showSnackbar(`Error: ${error.message || 'Unknown error'}`, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      image: null,
      joiningDate: new Date(),
      dob: null,
      type: 'ACD',
      secondaryContactNumber: '',
      position: 'TBA',
      exp: '',
    });
    setActiveStep(0);
  };

  console.log('action', action);
  console.log('activeStep', activeStep);
  return (
    <>
      {' '}
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="md"
        sx={{ borderRadius: 10 }} // Ensuring rounded corners
        PaperProps={{
          sx: {
            borderRadius: 10,
            overflow: 'hidden',
          },
        }}
      >
        <Box
          sx={{
            border: '1px solid #E31E25',
            borderRadius: 10,
            overflow: 'auto',
          }}
        >
          {SnackbarComponent}
          <DialogTitle
            sx={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: '#fff',
              backgroundColor: '#181818',
              padding: '16px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTopLeftRadius: '16px',
              borderTopRightRadius: '16px',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 4,
                // border: '1px solid white',
                flex: 1,
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: '#fff',
                  fontWeight: 'bold',
                  // border: '1px solid red',
                }}
              >
                {isEditMode ? 'Edit' : 'Create'} Technician
              </Typography>

              {/* Custom Stepper */}
              {!isEditMode && (
                <Box
                  sx={{
                    display: 'flex',
                    // border: '1px solid red',
                    gap: 2,
                    mr: 10,
                  }}
                >
                  {steps.map((label, index) => (
                    <Box
                      key={label}
                      sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                    >
                      <Box
                        sx={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          border: '1px solid red',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '14px',
                          backgroundColor:
                            activeStep === index ? 'red' : 'transparent',
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Typography
                        sx={{
                          fontSize: '12px',
                          color: '#fff',
                          fontWeight: activeStep === index ? 'bold' : 'normal',
                        }}
                      >
                        {label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}
            </Box>

            {/* Close button */}
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <Close />
            </IconButton>
          </DialogTitle>
          <Divider />
          <DialogContent sx={{ backgroundColor: '#181818', padding: '24px' }}>
            {activeStep == 0 && (
              <BasicForm
                formData={formData}
                onImageChange={handleImageChange}
                onRemoveImage={handleRemoveImage}
                handleChange={handleChange}
                setIsLoading={setIsLoading}
              />
            )}
            {activeStep == 1 && (
              <ProfessionalForm
                position={formData.position}
                experience={formData.exp}
                professionalSkills={professionalSkills}
                onSkillChange={handleSkillChange}
                handleChange={handleChange}
              />
            )}
          </DialogContent>
          <DialogActions sx={{ backgroundColor: '#181818', padding: '16px' }}>
            <DialogActions sx={{ backgroundColor: '#181818', padding: '16px' }}>
              {isEditMode && (
                <PrimaryButton
                  onClick={
                    activeStep == 0 ? handleSubmit : handleProDetailsSubmit
                  }
                  title={'Save'}
                  disabled={isLoading}
                />
              )}

              {!isEditMode && activeStep == 0 && (
                <PrimaryButton
                  onClick={handleNextStep}
                  title={'Next'}
                  disabled={isLoading}
                />
              )}

              {!isEditMode && activeStep == 1 && (
                <SecondaryButton
                  onClick={() => {
                    setActiveStep(0);
                  }}
                  title={'Back'}
                  disabled={isLoading}
                />
              )}
              {!isEditMode && activeStep == 1 && (
                <PrimaryButton
                  onClick={handleSubmit}
                  title={'Save'}
                  disabled={isLoading}
                />
              )}
            </DialogActions>
          </DialogActions>{' '}
        </Box>
      </Dialog>
    </>
  );
};
