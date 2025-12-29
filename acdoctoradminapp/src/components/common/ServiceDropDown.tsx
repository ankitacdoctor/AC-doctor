import React, { useEffect, useState } from 'react';
import {
  MenuItem,
  FormControl,
  Select,
  ListItemIcon,
  ListItemText,
  Checkbox,
} from '@mui/material';
import {
  AcUnit,
  Build,
  RoomService,
  Compress,
  LocalGasStation,
  Business,
  EvStation,
  CompareArrows,
} from '@mui/icons-material';
import { GETServices } from '../../services/service';
import {
  allowedServices,
  ICreateBooking,
  IService,
} from '../../utils/entities/interface';
import { AllowedService } from '../../utils/entities/type';

// Map enum values to display names

const serviceDisplayMap: Record<AllowedService, string> = {
  STERILIZATION: 'Sterilization',
  REPAIR: 'Repair',
  INSTALLATION: 'Installation',
  COMPRESSOR: 'Compressor',
  GAS_CHARGING: 'Gas Charging',
  COMMERCIAL_AC: 'Commercial AC',
  AMC: 'AMC',
  COPPER_PIPING: 'Copper Piping',
  OTHER: 'Other',
};

// Define the props for the ServiceDropdown component
interface ServiceDropdownProps {
  mode: 'add' | 'edit' | 'view';
  setSelected: React.Dispatch<React.SetStateAction<IService[] | null>>;
  disabled?: boolean;
  selected: IService[] | null;
  setDirtyBooking: React.Dispatch<React.SetStateAction<ICreateBooking>>;
}

const ServiceDropdown: React.FC<ServiceDropdownProps> = ({
  setSelected,
  disabled,
  selected,
  setDirtyBooking,
  mode,
}) => {
  const [serviceList, setServiceList] = useState<IService[]>([]);

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    if (selected) {
      setSelected(selected);
    }
  }, [selected]);

  const fetchServices = async () => {
    try {
      const response = await GETServices({ page: 1, limit: 100 });
      setServiceList(response.data); // assuming response.data returns the list of services
    } catch (error) {
      console.error('Failed to fetch services', error);
    }
  };

  const handleChange = (event: any) => {
    const selectedIds = event.target.value;

    const selectedServices = serviceList.filter((ser) =>
      selectedIds.includes(ser._id)
    );

    // Update selected services
    setSelected(selectedServices);

    // Handle service details update
    if (mode === 'add') {
      // Remove serviceDetails related to deselected services
      setDirtyBooking((prev) => ({
        ...prev,
        serviceDetails: prev.serviceDetails.filter((details) =>
          selectedIds.includes(details.service_id)
        ),
      }));
    }
  };

  console.log('serviceList', serviceList);
  return (
    <FormControl fullWidth>
      <Select
        id="service-select"
        multiple
        value={selected ? selected.map((service) => service?._id) : []}
        disabled={disabled}
        onChange={handleChange}
        renderValue={(selected) =>
          (selected as string[])
            .map((id) => {
              const service = serviceList.find((ser) => ser._id === id);
              return service
                ? serviceDisplayMap[service.key as AllowedService]
                : '';
            })
            .join(', ')
        }
      >
        {Array.isArray(serviceList) &&
          serviceList
            .filter((service) =>
              allowedServices.includes(service.key as AllowedService)
            )
            .map((serviceItem) => (
              <MenuItem key={serviceItem._id} value={serviceItem._id}>
                <ListItemIcon sx={{ mr: 3 }}>
                  <ServiceIcon imageUrl={serviceItem.icon} />
                </ListItemIcon>
                <ListItemText
                  primary={serviceDisplayMap[serviceItem.key as AllowedService]}
                />
                <Checkbox
                  checked={
                    selected
                      ? selected.some(
                          (service) => service?._id === serviceItem?._id
                        )
                      : false
                  }
                />
              </MenuItem>
            ))}
      </Select>
    </FormControl>
  );
};

export default ServiceDropdown;

const ServiceIcon = ({ imageUrl }: { imageUrl: string }) => {
  return (
    <img
      src={imageUrl}
      alt="Service Icon"
      style={{ width: '40px', height: '40px' }}
    />
  );
};
