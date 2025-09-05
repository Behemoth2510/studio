export type MedicalRecord = {
  id: string;
  date: string;
  type: 'Vaccination' | 'Deworming' | 'Flea Treatment' | 'Sterilization' | 'Other';
  notes: string;
  icon: React.ElementType;
};

export type Animal = {
  id: string;
  name: string;
  breed: string;
  temperament: 'Docile' | 'Hostile' | 'Unknown';
  status: 'On Street' | 'In Care';
  imageUrl: string;
  qrCodeUrl: string;
  medicalHistory: MedicalRecord[];
  description: string;
};
