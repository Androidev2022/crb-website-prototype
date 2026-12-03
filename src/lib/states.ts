import india from "@svg-maps/india";

export const stateName = (id: string) => india.locations.find((l) => l.id === id)?.name ?? id;
export const allStates = india.locations.map((l) => ({ id: l.id, name: l.name }));
