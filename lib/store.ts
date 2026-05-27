import { create } from 'zustand';

export interface CarDesign {
  id: string;
  name: string;
  bodyLength: number;
  bodyWidth: number;
  bodyHeight: number;
  wheelRadius: number;
  wheelWidth: number;
  enginePower: number; // horsepower
  mass: number; // kg
  color: string;
}

interface CarStore {
  car: CarDesign;
  updateCar: (updates: Partial<CarDesign>) => void;
  resetCar: () => void;
  isSimulating: boolean;
  setSimulating: (value: boolean) => void;
}

const defaultCar: CarDesign = {
  id: '1',
  name: 'My First Car',
  bodyLength: 5,
  bodyWidth: 2,
  bodyHeight: 1.5,
  wheelRadius: 0.5,
  wheelWidth: 0.3,
  enginePower: 200,
  mass: 1500,
  color: '#ff0000',
};

export const useCarStore = create<CarStore>((set) => ({
  car: defaultCar,
  updateCar: (updates) =>
    set((state) => ({
      car: { ...state.car, ...updates },
    })),
  resetCar: () => set({ car: defaultCar }),
  isSimulating: false,
  setSimulating: (value) => set({ isSimulating: value }),
}));
