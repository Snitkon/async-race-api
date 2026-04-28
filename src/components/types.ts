import { ICar } from "./car/car";

export type Cars = {
  items: ICar[];
  count: string | null;
};

export type BasicCar = {
  name: string;
  color: string;
};

export type Winner = {
    id: number;
    time: number;
    wins: number;
  };
  
  export type Winners = {
    items: Array<{
      car: ICar[];
      id: number;
      time: number;
      wins: number;
    }>;
    count: string | null;
  };
  
  export type Engine = { velocity: number; distance: number };
  
  export type DrivingStatus = {
    success: boolean;
    id: number;
    time: number;
  };
  
  export type Race = {
    name: string;
    color: string;
    id: number;
    time: number;
  };