import fs from "fs";
import os from "os";
import path from "path";

export type Config = {
    dbUrl: string;
    currentUserName: string;
}

export function setUser(user: string): void {
    const config = readConfig()
    config.currentUserName = user;
    writeConfig(config)
}

export function readConfig(): Config {
    const config = JSON.parse(fs.readFileSync(getConfigFilePath(), {encoding: "utf8"}))
    return validateConfig(config)
}

function getConfigFilePath(): string {
    return path.join(os.homedir(), ".gatorconfig.json");
}

function writeConfig(config: Config) {
    fs.writeFileSync(getConfigFilePath(), JSON.stringify(config, null, 2), {encoding: "utf8"});
}

function validateConfig(rawConfig: any): Config {
    if (!rawConfig.dbUrl || !rawConfig.currentUserName) {
        throw new Error("Invalid config: missing dbUrl or currentUserName");
    }
    return rawConfig;
}