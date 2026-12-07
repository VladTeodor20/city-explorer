# Backend City Explorer

Backendul Express folosește MariaDB în container și pornește pe portul `3000`. Containerul expune baza pe `3308`, pentru a nu intra în conflict cu alte servicii MariaDB de pe calculator.

## Pornire

1. Creează `server/.env` din `server/.env.example` și setează parole locale.
2. Din directorul `server`, pornește baza:

   ```powershell
   docker compose --env-file .env up -d
   ```

3. Instalează și pornește API-ul:

   ```powershell
   npm install
   npm run dev
   ```

4. În alt terminal, pornește interfața:

   ```powershell
   npm install --prefix app
   npm run dev --prefix app
   ```

## Rute

- `GET /api/destinatii` și `GET /api/destinatii/caut?oras=...`
- `POST /api/destinatii` și `PATCH /api/destinatii/:id`
- `GET /api/statistici?prag=3&tara=...`
- `GET /api/jurnal/raport?metoda=GET`
- `POST /api/ecou/:id` (observarea componentelor cererii)

Filtrele SQL folosesc parametri, iar aplicația transformă explicit tipurile returnate de MariaDB pentru interfață.

## Scripturi de laborator

Din `server`, `npm run types` afișează tipurile returnate de driver, iar `npm run generate` adaugă cele 200.000 de rânduri pentru experimentul cu index. Generatorul pornește numai când tabela conține cele șase destinații inițiale. După măsurători, datele de test se curăță cu `DELETE FROM destinatii WHERE id > 6;`; indexul poate rămâne.
