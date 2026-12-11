import si from "systeminformation";
import os from "node:os";

export const getBattery = async () => {
    const battery = await si.battery();

    if (!battery.hasBattery) {
        return "Battery information unavailable.";
    }

    return `🔋 Battery: ${battery.percent}%
Charging: ${battery.isCharging ? "Yes" : "No"}`;
};

export const getStatus = async () => {
    const cpu = await si.currentLoad();
    const ram = await si.mem();

    const total = ram.total / 1024 ** 3;
    const used = ram.active / 1024 ** 3;

    return `
💻 Laptop Status

CPU: ${cpu.currentLoad.toFixed(1)}%
RAM: ${used.toFixed(2)} / ${total.toFixed(2)} GB
OS: ${os.type()}
Hostname: ${os.hostname()}
Uptime: ${(os.uptime() / 3600).toFixed(2)} hours
    `;
};