# Cyna Mobile — Guide de démarrage

## 1. Cloner les projets

Les trois dépôts doivent être clonés **côte à côte**, dans les dossiers `backend`,
`frontend` et `mobile` : le `docker-compose.yml` du backend construit le frontend
via le chemin relatif `../frontend/app`.

```bash
mkdir projet-fil-rouge && cd projet-fil-rouge
git clone https://github.com/Kyliantvv/Back-projet-fil-rouge   backend
git clone https://github.com/Kyliantvv/Front-projet-fil-rouge  frontend
git clone https://github.com/Kyliantvv/MOBILE-projet-fil-rouge mobile
```

## 2. Installer les dépendances

```bash
cd mobile
npm install
```

## 3. Lancer le backend

```bash
cd ../backend
docker compose up -d --build
```

Attends de voir `apache2-foreground` dans les logs avant de continuer.

Puis crée le schéma de base et charge le catalogue (à faire une seule fois) :

```bash
docker compose exec backend php bin/console doctrine:migrations:migrate --no-interaction
docker compose exec -T database mysql -uapp -papp app < import_catalogue.sql
```

Vérifie que l'API répond : http://localhost:8000/api

---

## 4. Configurer le .env

```bash
cd ../mobile
cp .env.example .env
```

Trouve l'IP du PC/Mac qui fait tourner Docker :

- **Mac/Linux** : `ipconfig getifaddr en0`
- **Windows** : `ipconfig` → cherche "Adresse IPv4"

Ouvre `.env` et remplace :
```
EXPO_PUBLIC_API_URL=http://TON_IP:8000/api
```

---

## 5. Lancer l'app

```bash
npx expo start
```

---

## 6. Choisir comment tester

---

### Cas 1 — iPhone (Expo Go)

1. Installe **Expo Go** sur l'App Store
2. Assure-toi d'être sur le **même Wi-Fi** que le PC qui fait tourner Docker
3. Ouvre l'app **Appareil photo**, scanne le QR code dans le terminal
4. L'app s'ouvre dans Expo Go

---

### Cas 2 — Android (Expo Go)

1. Installe **Expo Go** sur le Play Store
2. Assure-toi d'être sur le **même Wi-Fi** que le PC qui fait tourner Docker
3. Ouvre **Expo Go**, appuie sur "Scan QR code", scanne le QR code dans le terminal
4. L'app se charge

---

### Cas 3 — Simulateur iOS sur Mac (sans iPhone)

1. Installe **Xcode** depuis le Mac App Store (gratuit, ~10 Go)
2. Lance une fois Xcode pour finir l'installation des outils
3. Dans le terminal :

```bash
npx expo start --ios
```

Le simulateur iPhone s'ouvre automatiquement.

> Ici `localhost` fonctionne, donc le `.env` peut rester `http://localhost:8000/api`

---

### Cas 4 — Émulateur Android sur Windows ou Linux (sans téléphone)

1. Installe **Android Studio** : https://developer.android.com/studio
2. Ouvre Android Studio → **Device Manager** → **Create Device**
3. Choisis un modèle (ex: Pixel 6) → télécharge une image système (API 33 ou +) → Finish
4. Lance l'émulateur avec le bouton ▶
5. Dans le terminal :

```bash
npx expo start --android
```

> Ici `localhost` ne fonctionne pas dans l'émulateur Android. Utilise `10.0.2.2` à la place :
> ```
> EXPO_PUBLIC_API_URL=http://10.0.2.2:8000/api
> ```

---

### Cas 5 — Émulateur Android sur Mac (sans iPhone)

Même chose que le Cas 4, Android Studio fonctionne aussi sur Mac.

---

## Résumé

| Situation | Outil | IP dans .env |
|---|---|---|
| iPhone | Expo Go (App Store) | IP du PC Docker |
| Android | Expo Go (Play Store) | IP du PC Docker |
| Pas de téléphone — Mac | Simulateur Xcode | `localhost` |
| Pas de téléphone — Windows/Linux | Émulateur Android Studio | `10.0.2.2` |
| Pas de téléphone — Mac (Android) | Émulateur Android Studio | `10.0.2.2` |

---

## Problèmes fréquents

| Erreur | Cause | Solution |
|---|---|---|
| "Network request failed" | Backend pas démarré ou mauvaise IP | Vérifie `docker compose up` et le `.env` |
| QR code qui ne fonctionne pas | Réseau différent | Lance `npx expo start --tunnel` |
| SDK incompatible | Version Expo Go différente | Lance `npx expo install --fix` puis `npm install` |
| "Unable to resolve module" | Dépendance manquante | `npx expo install <module>` |
