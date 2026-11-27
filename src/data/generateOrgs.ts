export interface Org {
  id: number;
  name: string;
  status: 'active' | 'suspended' | 'inactive';
  memberCount: number;
  owner: string;
  createdAt: number;
}

// Small seeded PRNG so every candidate sees exactly the same 50,000 records.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}

const FIRST = ['Northwind', 'Globex', 'Initech', 'Umbrella', 'Stark', 'Wayne',
  'Acme', 'Soylent', 'Meridian', 'Vertex', 'Cyberdyne', 'Tyrell', 'Aperture',
  'Hooli', 'Pied Piper', 'Massive Dynamic', 'Oceanic', 'Blue Sun', 'Virtucon'];
const SECOND = ['Traders', 'Industries', 'Logistics', 'Health', 'Foods',
  'Systems', 'Analytics', 'Partners', 'Holdings', 'Labs', 'Networks',
  'Ventures', 'Solutions', 'Group', 'Technologies'];
const STATUS = ['active', 'suspended', 'inactive'] as const;
const OWNERS = ['priya', 'arun', 'sana', 'vikram', 'meera', 'rahul'];

export function generateOrgs(count = 50_000): Org[] {
  const rand = rng(20260724);
  const out: Org[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const a = FIRST[Math.floor(rand() * FIRST.length)];
    const b = SECOND[Math.floor(rand() * SECOND.length)];
    out[i] = {
      id: i + 1,
      name: `${a} ${b} ${i + 1}`,
      status: STATUS[Math.floor(rand() * STATUS.length)],
      memberCount: Math.floor(rand() * 5000),
      owner: OWNERS[Math.floor(rand() * OWNERS.length)],
      createdAt: Date.UTC(2023, 0, 1) + Math.floor(rand() * 9.5e10),
    };
  }
  return out;
}
