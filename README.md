# Chess

Gratis sjakk i nettleseren. Ingen konto og ingen reklame.

- Spill mot en venn med en lenke, finn en motspiller, eller del skjerm
- Ni trenere og en datamaskin med fem nivåer
- Sjakkoppgaver: matt i ett, to og tre trekk
- Rating med graf, lagret bare på enheten din
- Ferdige meldinger til motspilleren, ingen fri chat
- 2D og 3D, historikk og reprise med oppsummering
- Dagens oppgave, og spill mot trener og maskin uten nett
- Egne lyder for trekk, slag, rokade og sjakk, laget i nettleseren

Alt ligger i `index.html`. På nett sendes trekkene kryptert gjennom fire gratis, åpne MQTT-tjenester samtidig (EMQX, HiveMQ, Eclipse og Mosquitto). Det holder at én av dem virker. Tjenestene er laget for testing og har ingen garanti.

Skriften Sora har lisensen SIL Open Font License, se `sora-lisens.txt`.
