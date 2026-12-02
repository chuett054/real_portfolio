# Cole's other side projects

## Boom Supersonic Challenge

Cole Huetten is building a small jet to fly supersonic, for Boom Supersonic's $800,000 prize for the first amateur to fly a homemade remote control jet faster than the speed of sound. The plane has to weigh 55 pounds or less with fuel, use a jet engine (no rockets), and stay supersonic for at least five seconds, twice in one day. The contest runs until the end of 2030. Most of the competition is students and hobbyists.

Update #1 (November 20, 2026): Cole's first step was a Python bench logger. It reads a sensor, saves every reading to a CSV with a timestamp, and plots it. If the sensor disconnects mid test, earlier readings stay saved. He started with software because he didn't want to spend money on hardware yet.

## De-Googling

Cole replaced most Google apps with private, self-hosted versions.

### Google Drive replacement

Cole turned an old Dell XPS 15 into his own private Google Drive that he can open from his iPhone and Mac. He ran Ubuntu inside Windows with WSL, used File Browser Quantum (an open source, web based file manager) locked to one folder with sign ups off, and used Tailscale to give the drive a private HTTPS address that only his own devices can reach, without opening any router ports. Next steps are a backup and his own RAG search over the files.
