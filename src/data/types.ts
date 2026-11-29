export type RecordType =
  | 'prescription'
  | 'blood_test'
  | 'discharge_summary'
  | 'consultation_note'
  | 'imaging_report';

export type ReleaseType = 'immediate' | 'extended' | 'delayed_release';

export interface SimulatedEntity {
  simulated: true;
}

export interface Patient extends SimulatedEntity {
  id: string;
  display_name: string;
  age: number;
}

export interface Hospital extends SimulatedEntity {
  id: string;
  name: string;
  city: string;
}

export interface Doctor extends SimulatedEntity {
  id: string;
  name: string;
  specialty: string;
  hospital_id: string;
}

export interface TestResult {
  name: string;
  value: number;
  unit: string;
  reference_range: string;
}

export interface MedicalRecord extends SimulatedEntity {
  id: string;
  type: RecordType;
  title: string;
  date: string;
  hospital_id: string;
  summary: string;
  results?: TestResult[];
  medicine_ids?: string[];
}

export interface Medicine extends SimulatedEntity {
  id: string;
  name: string;
  active_ingredient: string;
  strength: string;
  dosage_form: string;
  route: string;
  release_type: ReleaseType;
  combination: boolean;
  illustrative_price_rupees: number;
  brand_placeholder: string;
}

export interface AppointmentSlot extends SimulatedEntity {
  id: string;
  doctor_id: string;
  date: string;
  time: string;
  available: boolean;
}

export interface Supplier extends SimulatedEntity {
  id: string;
  name: string;
  city: string;
}

export interface DeliveryPartner extends SimulatedEntity {
  id: string;
  name: string;
  service_area: string;
}

export interface DemoData {
  patient: Patient;
  hospitals: Hospital[];
  doctors: Doctor[];
  records: MedicalRecord[];
  medicines: Medicine[];
  appointment_slots: AppointmentSlot[];
  suppliers: Supplier[];
  delivery_partners: DeliveryPartner[];
}