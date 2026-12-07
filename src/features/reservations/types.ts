export type Reservation = {
  id: number;
  chargerId: number;
  chargerName: string;
  chargerLocation: string;
  startsAt: string;
  endsAt: string;
};

export type Charger = {
  id: number;
  name: string;
  location: string;
};

export type CreateReservationRequest = {
  chargerId: number;
  startsAt: string;
  hours: number;
};
