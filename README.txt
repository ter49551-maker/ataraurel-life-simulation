ATARAUREL LIFE SIMULATION MULTIPLAYER — V4 STARTER

New gameplay systems:
- Drag the game screen to rotate the camera; joystick controls movement.
- Build mode: choose house, farm plot, barn, office, police station, fire station, hospital, prison, city hall, school, then tap the world to place it.
- Wallet starts with 500 demo coins; building prices are deducted.
- Job board: farmer, rancher, office worker, police, firefighter, doctor, nurse, paramedic, mayor, president.
- Job shifts and accelerated in-game clock.
- Daily salary simulation (prototype timing).
- City services and government overview panel.
- Multiplayer server stores placed buildings per room and broadcasts new placements.

Important limitations:
- This is a playable prototype/starter, not a finished MMO.
- Job hiring is currently a local demo action; job assignments, government permissions, emergency dispatch, police/prison gameplay, ambulance/medical gameplay, detailed farming/animal systems, construction progression, and persistent player economy still need implementation.
- Economy and time are currently client-side prototype logic, not authoritative server systems. Do not treat money as secure or persistent.
- Buildings sync through server room events but are not saved to a permanent database yet.
- Server is configured for up to 200 players per room, but that is not a performance guarantee. Real 100–200 player capacity requires a suitable always-on host, optimization, database, and load tests.
- Deploy this as a Node.js web service, not static-only hosting. Upload project to GitHub and deploy with npm install / npm start.
- This is still a mobile web game, not APK yet.
