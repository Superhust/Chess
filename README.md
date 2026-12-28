# Chess

Gratis sjakk i nettleseren. Ingen konto og ingen reklame.

- Spill mot en venn med en lenke, finn en motspiller, eller del skjerm
- Ni trenere og en datamaskin med fem nivåer
- Lær åpninger: ti åpninger med piler på brettet, og prøv uten piler etterpå
- Sjakkoppgaver: matt i ett, to og tre trekk
- Rating med graf, lagret bare på enheten din
- Ferdige meldinger til motspilleren, ingen fri chat
- 2D og 3D, historikk og reprise med oppsummering
- Dagens oppgave, og spill mot trener og maskin uten nett
- Analyse med Stockfish 19 og en åpningsbok med 7981 stillinger
- Forhåndstrekk: legg inn trekk mens motstanderen tenker
- Egne lyder for trekk, slag, rokade og sjakk, laget i nettleseren

Spillet ligger i `index.html`. Mappen `stockfish` inneholder sjakkmotoren Stockfish 19 Lite, uendret, med lisensen GPLv3 (se `stockfish/LES-MEG.txt`). `apninger.txt` er laget av [chess-openings](https://github.com/lichess-org/chess-openings) fra Lichess (CC0). På nett sendes trekkene kryptert gjennom fire gratis, åpne MQTT-tjenester samtidig (EMQX, HiveMQ, Eclipse og Mosquitto). Det holder at én av dem virker. Tjenestene er laget for testing og har ingen garanti.

Skriften Sora har lisensen SIL Open Font License, se `sora-lisens.txt`.
