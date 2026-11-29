import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { DemoData } from './types';

const data = JSON.parse(readFileSync(new URL('./demo.json', import.meta.url), 'utf8')) as DemoData;
const collections = [data.hospitals, data.doctors, data.records, data.medicines, data.appointment_slots, data.suppliers, data.delivery_partners];

describe('fictional Hospitel data set', () => {
  it('marks the patient and every data entity as simulated', () => {
    expect(data.patient.simulated).toBe(true);
    expect(collections.every((items) => items.every((item) => item.simulated === true))).toBe(true);
  });
  it('contains the required fictional sample coverage', () => {
    expect(data.patient.id).toBe('DEMO-0001');
    expect(data.hospitals).toHaveLength(3);
    expect(data.doctors).toHaveLength(6);
    expect(data.records).toHaveLength(10);
    expect(new Set(data.records.map((record) => record.hospital_id)).size).toBe(2);
    expect(data.medicines).toHaveLength(10);
  });
});