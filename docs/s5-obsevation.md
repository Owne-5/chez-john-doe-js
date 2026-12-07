# ATELIER 1

#### Question 2

- Avec (3000, 1000) la requete se fait annulee par le client apres 967 ms.
- Avec (500, 1000) la requete est effectue en 522 ms.

#### Question 2

Oui c'est un probleme et pour l'eviter proprement on peut verifier si le status de la requete est valide (`200 OK`) puis lance le `abort()` juste apres.

# ATELIER 2

#### Question 1

- L'erreur afficher a pour nom: **TimeoutError**

# ATELIER 3

#### Question 4

- **Cas 1 (2 echecs)**

| Essais | Delai  |
| ------ | ------ |
| 1      | 255 ms |
| 2      | 407 ms |

- Effectivement le delai entre deux requete double. 