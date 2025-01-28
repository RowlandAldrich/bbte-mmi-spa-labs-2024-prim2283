export interface Tour {
  id: number;
  name: string;
  startPlace: string;
  endPlace: string;
  startTime: string;
  price: number;
}

export interface TourCardProps {
  id: number;
  name: string;
  startPlace?: string;
  endPlace?: string;
  startTime?: string;
  price: number;
  detailed?: boolean;
  onClick: () => void;
}
