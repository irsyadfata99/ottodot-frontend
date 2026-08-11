export interface SeededStudent {
  id: number;
  name: string;
  parentName: string;
}

export const SEEDED_STUDENTS: SeededStudent[] = [
  { id: 1, name: "Andi", parentName: "Budi Santoso" },
  { id: 2, name: "Rina", parentName: "Siti Aminah" },
  { id: 3, name: "Dewi", parentName: "Siti Aminah" },
  { id: 4, name: "Kevin", parentName: "John Doe" },
];
