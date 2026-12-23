import os from 'os';
import path from 'path';

// Hostinger replaces the app folder on every deploy, so leads and bookings saved inside it would be lost.
const onHostinger = process.cwd().split(path.sep).includes('hbuilds');
const root = onHostinger ? path.join(os.homedir(), '2xcel-site-data') : process.cwd();

export const dataPath = (...parts: string[]) => path.join(root, ...parts);
