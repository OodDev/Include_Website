# Da fare prima del lancio ufficiale

Aggiornato: 23 dicembre 2026.

Il sito è online in **anteprima** su https://includeproject.eu: chi ha il link
lo vede, ma chiede ai motori di ricerca di non indicizzarlo. Questo file elenca
i passi essenziali per il lancio. L'elenco completo è in
[launch-checklist.md](launch-checklist.md) e [owner-inputs.md](owner-inputs.md).

## Già fatto

- [x] Dominio registrato e indirizzo email del titolare verificato
- [x] DNS puntato a GitHub Pages, `www` compreso
- [x] HTTPS attivo e obbligatorio
- [x] Sito pubblicato in anteprima

## 1. Testi legali

Le quattro pagine sono bozze. Finché non sono approvate, la pubblicazione
definitiva si blocca da sola (`pnpm check:launch`).

Dati da raccogliere:

- [ ] Titolare del trattamento: conferma dell'identità e recapiti
- [ ] DPO: previsto o no; se sì, recapiti
- [ ] Base giuridica, tempi di conservazione ed elenco dei fornitori
- [ ] Editore del sito e dati di registrazione
- [ ] Licenza dei testi e dei materiali scaricabili
- [ ] Contatto per privacy e accessibilità, con tempi di risposta

Poi:

- [ ] Inserire i dati nelle pagine in `content/legal/en/`
- [ ] Far approvare i testi a chi segue la parte legale
- [ ] Solo dopo l'approvazione: `status: published` e `humanReviewed: true`

## 2. Contatti

Il modulo e la newsletter sono spenti: GitHub Pages non può ricevere messaggi.

- [ ] Scegliere un'email pubblica del progetto
- [ ] Pubblicarla nella pagina Contatti
- [ ] Correggere il testo della pagina, che invita ancora a usare il modulo
- [ ] Decidere se il modulo e la newsletter servono (richiedono un altro servizio)

## 3. Avviso privacy

- [ ] Rivedere il testo: parla di "cookie necessari", ma il sito non ne usa
- [ ] Decidere se tenere "Accept all", che oggi non attiva nulla

## 4. Accessibilità

- [ ] Ripetere i controlli dopo le correzioni di novembre
- [ ] Provare il sito con un lettore di schermo
- [ ] Aggiornare la dichiarazione di accessibilità con i risultati

## 5. Account

- [ ] Rivedere accessi e sicurezza degli account che gestiscono dominio e sito

## 6. Pubblicazione definitiva

- [ ] `pnpm check:launch` passa senza errori
- [ ] Push su `main` con i controlli automatici verdi
- [ ] GitHub → Actions → "Publish to GitHub Pages" → `mode: production`
- [ ] Verificare che le pagine non abbiano più `noindex`
- [ ] Inviare la sitemap a Google Search Console e Bing

Il push da solo non aggiorna il sito: va sempre avviata la pubblicazione.
