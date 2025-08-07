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
  {
    name: "Tallinn Ülemiste City",
    address: "Sepise 7, Tallinn, Estonia",
    point: { latitude: 59.416, longitude: 24.799 },
    chargers: [
      {
        id: "CH-21001",
        connectors: [
          {
            id: 1,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 22,
            priceInCentsPerKWh: 37,
          },
          {
            id: 2,
            connectorType: "Combo CCS",
            status: "IN USE",
            maxPowerOutputKW: 100,
            priceInCentsPerKWh: 50,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Kristiine Keskus",
    address: "Endla 45, Tallinn, Estonia",
    point: { latitude: 59.428, longitude: 24.723 },
    chargers: [
      {
        id: "CH-31001",
        connectors: [
          {
            id: 1,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 22,
            priceInCentsPerKWh: 38,
          },
          {
            id: 2,
            connectorType: "CHAdeMO",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 44,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Rocca al Mare",
    address: "Paldiski mnt 102, Tallinn, Estonia",
    point: { latitude: 59.43, longitude: 24.65 },
    chargers: [
      {
        id: "CH-32001",
        connectors: [
          {
            id: 1,
            connectorType: "Combo CCS",
            status: "AVAILABLE",
            maxPowerOutputKW: 100,
            priceInCentsPerKWh: 52,
          },
          {
            id: 2,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 22,
            priceInCentsPerKWh: 36,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Mustamäe Keskus",
    address: "Tammsaare tee 104a, Tallinn, Estonia",
    point: { latitude: 59.397, longitude: 24.677 },
    chargers: [
      {
        id: "CH-33001",
        connectors: [
          {
            id: 1,
            connectorType: "CHAdeMO",
            status: "IN USE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 45,
          },
          {
            id: 2,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 22,
            priceInCentsPerKWh: 37,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Lasnamäe Centrum",
    address: "Mustakivi tee 13, Tallinn, Estonia",
    point: { latitude: 59.444, longitude: 24.87 },
    chargers: [
      {
        id: "CH-34001",
        connectors: [
          {
            id: 1,
            connectorType: "Combo CCS",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 41,
          },
          {
            id: 2,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 22,
            priceInCentsPerKWh: 36,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Balti Jaam",
    address: "Toompuiestee 37, Tallinn, Estonia",
    point: { latitude: 59.441, longitude: 24.738 },
    chargers: [
      {
        id: "CH-35001",
        connectors: [
          {
            id: 1,
            connectorType: "CHAdeMO",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 43,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Kadriorg",
    address: "Narva mnt 95, Tallinn, Estonia",
    point: { latitude: 59.438, longitude: 24.791 },
    chargers: [
      {
        id: "CH-36001",
        connectors: [
          {
            id: 1,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 22,
            priceInCentsPerKWh: 39,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Telliskivi",
    address: "Telliskivi 60a, Tallinn, Estonia",
    point: { latitude: 59.438, longitude: 24.728 },
    chargers: [
      {
        id: "CH-37001",
        connectors: [
          {
            id: 1,
            connectorType: "Combo CCS",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 42,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Pirita Selver",
    address: "Merivälja tee 24, Tallinn, Estonia",
    point: { latitude: 59.47, longitude: 24.828 },
    chargers: [
      {
        id: "CH-38001",
        connectors: [
          {
            id: 1,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 22,
            priceInCentsPerKWh: 38,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Sikupilli",
    address: "Tartu mnt 87, Tallinn, Estonia",
    point: { latitude: 59.426, longitude: 24.797 },
    chargers: [
      {
        id: "CH-39001",
        connectors: [
          {
            id: 1,
            connectorType: "CHAdeMO",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 44,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Järve Keskus",
    address: "Pärnu mnt 238, Tallinn, Estonia",
    point: { latitude: 59.397, longitude: 24.713 },
    chargers: [
      {
        id: "CH-40001",
        connectors: [
          {
            id: 1,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 22,
            priceInCentsPerKWh: 37,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Magistrali Keskus",
    address: "Sõpruse pst 201/203, Tallinn, Estonia",
    point: { latitude: 59.41, longitude: 24.701 },
    chargers: [
      {
        id: "CH-41001",
        connectors: [
          {
            id: 1,
            connectorType: "Combo CCS",
            status: "AVAILABLE",
            maxPowerOutputKW: 50,
            priceInCentsPerKWh: 41,
          },
        ],
      },
    ],
  },
  {
    name: "Tallinn Stockmann",
    address: "Liivalaia 53, Tallinn, Estonia",
    point: { latitude: 59.432, longitude: 24.76 },
    chargers: [
      {
        id: "CH-42001",
        connectors: [
          {
            id: 1,
            connectorType: "Type 2",
            status: "AVAILABLE",
            maxPowerOutputKW: 22,
            priceInCentsPerKWh: 36,
          },
        ],
      },
    ],
  },
];
