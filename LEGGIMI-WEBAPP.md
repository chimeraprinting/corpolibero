# Corpo Libero (web app per iPhone)

Programmi di allenamento di 6 settimane, a corpo libero e con i pesi.
Tutti gli esercizi sono disponibili, senza acquisti.

Indirizzo: https://chimeraprinting.github.io/corpolibero/

## Cosa fa

- 22 esercizi: 11 a corpo libero, 11 con manubri o bilanciere
- Test iniziale, poi un piano di 18 giornate (6 settimane × 3) mostrate come schede da scorrere, e test finale
- Allenamento guidato: serie, recupero con timer e segnale sonoro, ultima serie al massimo
- Profilo (sesso, età, altezza, peso, attività): fabbisogno calorico (Mifflin-St Jeor) e calorie stimate per allenamento (MET del Compendium 2024)
- Promemoria nel Calendario dell'iPhone, con testo personalizzato
- Accesso con Google facoltativo: i progressi si salvano sull'account e si ritrovano su ogni dispositivo
- Si aggiunge alla schermata Home e funziona anche senza rete

## Cosa non può fare

- Notifiche push programmate: su iPhone servirebbe un server che le invia (Firebase a pagamento). Per questo i promemoria passano dal Calendario.
- Apple Watch e app Salute: servono a un'app nativa.

## Accesso con Google (Firebase)

1. Console Firebase, progetto `corpo-libero-dc6cb` (account Chimera Printing) > Impostazioni progetto > Le tue app > app Web: copia i valori di `firebaseConfig` in `firebase-config.js`, al posto di `DA_COMPILARE`.
2. Authentication > Metodo di accesso: Google attivo.
3. Authentication > Settings > Domini autorizzati: `chimeraprinting.github.io`.
4. Firestore Database creato, con queste regole:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /corpolibero/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

Finché `firebase-config.js` resta con `DA_COMPILARE`, l'app funziona lo stesso e salva solo sul telefono.

## Dati

Un documento per persona: `corpolibero/{uid}` con `state` (JSON) e `ts`.
Fra telefono e account vince la modifica più recente, programma per programma;
lo storico degli allenamenti si unisce senza doppioni.
