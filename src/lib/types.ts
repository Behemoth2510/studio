export type MedicalRecord = {
  id: string;
  date: string;
  type: 'Vacinação' | 'Vermifugação' | 'Tratamento Antipulgas' | 'Esterilização' | 'Outro';
  notes: string;
  icon: React.ElementType;
};

export type Animal = {
  id: string;
  name: string;
  breed: string;
  temperament: 'Dócil' | 'Hostil' | 'Desconhecido';
  status: 'Na Rua' | 'Abrigado';
  imageUrl: string;
  qrCodeUrl: string;
  medicalHistory: MedicalRecord[];
  description: string;
};
