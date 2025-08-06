export type ConnectorType = "CHAdeMO" | "Type 2" | "Combo CCS";

export type ConnectorStatus = "AVAILABLE" | "UNAVAILABLE" | "IN USE";

export interface Connector {
  id: number;
  connectorType: ConnectorType;
  status: ConnectorStatus;
  maxPowerOutputKW: number;
  priceInCentsPerKWh: number;
}

export interface Charger {
  id: string;
  connectors: Connector[];
}

export interface Location {
  name: string;
  address: string;
  point: { latitude: number; longitude: number };
  chargers: Charger[];
}

export const locationList: Location[] = [
  {
    name: "Väike Rannavärav 6",
    address: "Väike Rannavärav 6, Tallinn, Estonia",
    point: { latitude: 59.441466, longitude: 24.751405 },
    chargers: [
      {
        id: "CH-12002",
        connectors: [
          {
            id: 1,
            connectorType: "CHAdeMO",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 42,
          },
          {
            id: 2,
            connectorType: "CHAdeMO",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 42,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Vabaduse väljak P-1",
    address: "Vabaduse väljak 9, Tallinn, Estonia",
    point: { latitude: 59.433014, longitude: 24.744803 },
    chargers: [
      {
        id: "CH-12051",
        connectors: [
          {
            id: 1,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 42,
          },
          {
            id: 2,
            connectorType: "CHAdeMO",
            status: "UNAVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 42,
          },
        ],
      },
      {
        id: "CH-12052",
        connectors: [
          {
            id: 1,
            connectorType: "Combo CCS",
            status: "IN USE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 42,
          },
          {
            id: 2,
            connectorType: "CHAdeMO",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 42,
          },
        ],
      },
    ],
  },
];
