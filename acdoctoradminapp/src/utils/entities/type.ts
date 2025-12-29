export type BaseCategory =
  | 'BASIC'
  | 'GAS_CHG'
  | 'COPPER_PIPING'
  | 'AMC'
  | 'COMM_AC';
export type TechnicianLevel =
  | 'TRAINEE'
  | 'JUNIOR'
  | 'SENIOR'
  | 'LEAD'
  | 'CERTIFIED_SPECIALIST';

export type BookingStatus =
  | 'BOOKED'
  | 'ASSIGNMENT_PENDING'
  | 'TECHNICIAN_ASSIGNED'
  | 'IN_PROGRESS'
  | 'PAYMENT_PENDING'
  | 'PAID'
  | 'CANCELLED'
  | 'ASSIGNED'
  | 'COMPLETE'
  | 'DONE';

export type AllowedService =
  | 'STERILIZATION'
  | 'REPAIR'
  | 'INSTALLATION'
  | 'COMPRESSOR'
  | 'GAS_CHARGING'
  | 'COMMERCIAL_AC'
  | 'AMC'
  | 'COPPER_PIPING'
  | 'OTHER';
export type BookingSlot = 'FIRST_HALF' | 'SECOND_HALF';

export type ErrorCodeCategory = 'INVERTOR' | 'NON_INVERTOR';
export type Otherissues =
  | 'Water leakage'
  | 'Noice problem'
  | 'Gas topup'
  | 'PCB fault'
  | 'Remote fault'
  | 'Fan/ Blower fault'
  | 'Fan motor'
  | 'Outdoor fan fault'
  | 'Outdoor fan Blade fault'
  | 'Outdoor fan motor fault'
  | 'Others';

export type CustomerType = 'RETAIL' | 'HNI' | 'SME' | 'LARGE_SCALE';
export type TechnicianPosition =
  | 'TBA'
  | 'HELPER'
  | 'TECHNICIAN'
  | 'SENIOR TECHNICIAN'
  | 'SUPERVISOR'
  | 'MANAGER';

export type TechnicianType = 'ACD' | 'FC';
export type TechnicianStatus =
  | 'SIGNED_UP'
  | 'PROFILE_CREATED'
  | 'KYC_PENDING'
  | 'ON_BOARDING'
  | 'ON_JOB'
  | 'AVAILABLE'
  | 'ON_LEAVE'
  | 'ON_BREAK'
  | 'ON_TRAINING'
  | 'DISABLED'
  | 'TERMINATED'
  | 'RESIGNED';

export type TechnicianKycStatus =
  | 'TBU'
  | 'PENDING'
  | 'IN_REVIEW'
  | 'VERIFIED'
  | 'REJECTED'
  | 'REQUESTED';

export type LeaveType = 'SICK_LEAVE' | 'CASUAL_LEAVE' | 'PAID_LEAVE';
