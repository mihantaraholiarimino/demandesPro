# DemandesPro

Plateforme web de gestion des demandes internes en entreprise (congés, matériel, panne informatique, achat) avec un circuit de validation.

## Fonctionnalités

- Connexion sécurisée et rôles : employé, responsable, administrateur
- Création, soumission et annulation d'une demande
- Validation ou refus par le responsable ou l'administrateur
- Historique de chaque demande
- Solde de congés, notifications et emails
- Tableau de bord et affichage adapté au mobile

## Démonstration
https://github.com/user-attachments/assets/8dc846ed-0014-4296-843e-59371b8c074b

## Aperçu

### Connexion
![Page de connexion](docs/captures/01-connexion.png)

### Tableau de bord
![Tableau de bord](docs/captures/02-tableau-de-bord.png)

### Nouvelle demande
![Formulaire de nouvelle demande](docs/captures/03-nouvelle-demande.png)

### Détail et historique
![Détail d'une demande](docs/captures/04-detail-historique.png)

### Demandes à traiter
![Demandes à traiter](docs/captures/05-demandes-a-traiter.png)

## Technologies

- API : Laravel 13, Sanctum, MySQL
- Front : React, Vite, Tailwind CSS
- Conception : MERISE et UML

## Installation

Prérequis : PHP 8.3+, Composer, Node.js 22, MySQL.

Créez d'abord une base MySQL vide nommée `demandespro`.

Sous l'invite de commandes Windows (CMD), remplacez `cp` par `copy`.

### API

```bash
cd api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

Si nécessaire, adaptez les identifiants MySQL dans `.env` avant la migration.

### Front (dans un second terminal)

```bash
cd web
npm install
cp .env.example .env
npm run dev
```

Ouvrez ensuite http://localhost:5173.

## Comptes de démonstration

Mot de passe : `password123` (usage local uniquement).

| Rôle | Email |
|---|---|
| Administrateur | admin@demandespro.mg |
| Responsable | responsable@demandespro.mg |
| Employé | employe@demandespro.mg |

En local, les emails ne sont pas envoyés : ils sont écrits dans `api/storage/logs/laravel.log`.

## Perspectives

- Réinitialisation du mot de passe oublié
