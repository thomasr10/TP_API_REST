# TP API REST

## Développeurs

- Thibault LECHANTRE
- Thomas RIVOIRE

## Guide d'utilisation

### 1. Installer les dépendances

```bash
npm install
```

### 2. Lancer le serveur

```bash
nodemon
```

### 3. Tester les routes

#### Inscription

`POST http://localhost:3000/api/users/register`

```json
{
    "email": "test",
    "password": "123"
}
```

#### Connexion

`POST http://localhost:3000/api/users/login`

```json
{
    "email": "test",
    "password": "123"
}
```

> **Le token est renvoyé dans la réponse et doit être copié pour utiliser les routes suivantes.**

#### Accéder aux créneaux libres

`GET http://localhost:3000/api/slots`

> **Il faut ajouter le token dans les headers : `x-access-token`.**

#### Réserver un créneau

`POST http://localhost:3000/api/slots`

> **Il faut ajouter le token dans les headers : `x-access-token`.**
>
> **Il faut ajouter l'id du créneau souhaité dans le corps de la requête :**

```json
{
    "slotId": "slot-1"
}
```