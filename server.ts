import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
import { Charger, Connector, Location, locationList } from "./db";
import fs from "fs";
import path from "path";

type Session = {
  sessionId: string;
  vehicleId: string;
  chargerId: string;
  connectorId: number;
  startTime: number;
  socStart: number;
  socCurrent: number;
  energyDelivered: number;
  price: number;
  charging: boolean;
  interval?: NodeJS.Timeout;
};

const app = express();
app.use(cors());
app.use(express.json());

const chargerMap = new Map<string, { charger: Charger; location: Location }>();
const connectorMap = new Map<
  string,
  { connector: Connector; charger: Charger; location: Location }
>();

for (const location of locationList) {
  for (const charger of location.chargers) {
    chargerMap.set(charger.id, { charger, location });
    for (const connector of charger.connectors) {
      connectorMap.set(`${charger.id}:${connector.id}`, {
        connector,
        charger,
        location,
      });
    }
  }
}

const sessions: Record<string, Session> = {};

const vehicle = {
  name: "Tesla Model 3",
  batteryCapacityKWh: 40,
  consumptionKWhPer100Km: 17,
  maxChargeKW: 50,
  initialSoC: 40,
};

/**
 * Get avatar
 */
app.get("/api/v1/avatar/:userId", (req, res) => {
  const userId = req.params.userId;
  const exts = ["jpg", "png", "jpeg"];
  let found = false;
  for (const ext of exts) {
    const filePath = path.join(
      __dirname,
      "public/avatars/",
      `${userId}.${ext}`,
    );
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
      found = true;
      break;
    }
  }
  if (!found) {
    res.sendFile(path.join(__dirname, "public/avatars/default.png"));
  }
});

/**
 * Get locations
 */
app.get("/api/v1/locations", (_, res) => {
  res.json(locationList);
});

/**
 * Start a charging session
 */
app.post("/api/v1/charging/start", (req, res) => {
  const { vehicleId, chargerId, connectorId, socStart } = req.body;
  const sessionId = uuidv4();
  const session: Session = {
    sessionId,
    vehicleId,
    chargerId,
    connectorId,
    startTime: Date.now(),
    socStart,
    socCurrent: socStart,
    energyDelivered: 0,
    price: 0,
    charging: true,
  };
  sessions[sessionId] = session;
  simulateCharging(sessionId);
  res.json({ sessionId });
});

/**
 * Poll session state
 */
app.get("/api/v1/charging/session/:sessionId", (req, res) => {
  const session = sessions[req.params.sessionId];
  if (!session) return res.status(404).json({ error: "Session not found" });

  const { interval, ...sessionClean } = session;

  res.json(sessionClean);
});

/**
 * Stop the charging session
 */
app.post("/api/v1/charging/stop", (req, res) => {
  const { sessionId } = req.body;
  const session = sessions[sessionId];
  if (!session) return res.status(404).json({ error: "Session not found" });
  session.charging = false;
  if (session.interval) clearInterval(session.interval);
  res.json({ success: true });
});

/**
 * Simulate charging progress
 */
function simulateCharging(sessionId: string) {
  const session = sessions[sessionId];
  if (!session) return;

  const result = connectorMap.get(
    `${session.chargerId}:${session.connectorId}`,
  );
  if (!result) return;
  const { connector } = result;

  const chargingPowerKW = Math.min(
    connector.maxPowerOutputKW,
    vehicle.maxChargeKW,
  );
  const pricePerKWh = connector.priceInCentsPerKWh / 100;

  session.interval = setInterval(() => {
    if (!session.charging || session.socCurrent >= 100) {
      clearInterval(session.interval);
      session.charging = false;
      return;
    }
    // How much % and kWh to add per second
    const percentPerSecond =
      (chargingPowerKW / vehicle.batteryCapacityKWh / 3600) * 100;
    session.socCurrent = Math.min(session.socCurrent + percentPerSecond, 100);
    const kWhPerSecond = chargingPowerKW / 3600;
    session.energyDelivered += kWhPerSecond;
    session.price = session.energyDelivered * pricePerKWh;
  }, 1000);
}

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Mock EV Charging backend running on http://localhost:${PORT}`);
});
