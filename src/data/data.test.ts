import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { DemoData } from './types';

const demoData = JSON.parse(
  readFileSync(new URL('./demo.json', import.meta.url), 'utf8')
) as DemoData;

describe('fictional Hospitel data set', () => {
  it('marks the patient and every data entity as simulated', () => {
    expect(demoData.patient.simulated).toBe(true);
    for (const collection of [
      demoData.hospitals,
      demoData.doctors,
      demoData.records,
      demoData.medicines,
      demoData.appointment_slots,
      demoData.suppliers,
      demoData.delivery_partners
    ]) {
      expect(collection.every((item) => item.simulated === true)).toBe(true);
    }
  });

  it('contains the required fictional sample coverage', () => {
    expect(demoData.patient.id).toBe('DEMO-0001');
    expect(demoData.hospitals).toHaveLength(3);
    expect(demoData.doctors).toHaveLength(6);
    expect(demoData.records).toHaveLength(10);
    expect(new Set(demoData.records.map((record) => record.hospital_id)).size).toBe(2);
    expect(demoData.medicines).toHaveLength(10);
  });
});