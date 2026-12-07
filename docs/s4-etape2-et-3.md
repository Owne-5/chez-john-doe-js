# SEANCE 4 ATELIER 1

## ETAPE 2

| VERSION                    | DUREE MESUREE | CE QUE MONTRE LE TERMINAL DU SERVEUR                                                                                  |
| -------------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------- |
| Sequentielle (12 requêtes) | 9886 ms       | Affiche la requêtes envoyer au serveur et juste apres la reponse du serveur                                           |
| Concurence (12 requêtes)   | 832 ms        | Affiche toute la liste des requêtes envoyer vers le serveur (en un bloc) puis la liste des reponses recu (en un bloc) |

## ETAPE 3

| Situation                                                                 | Reponse      | Justification                                                 |
| ------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------- |
| a) Afficher la carte et la liste des commandes sur la même page           | concurence   | la carte n'a pas besoin de la réponse des commandes           |
| b) Créer une commande, puis afficher son numéro                           | sequentielle | la numero a besoin de la réponse de la commande               |
| c) Récupérer une commande, puis le détail de chacun de ses plats          | sequentielle | la detail de chaque plat a besoin de la réponse des commandes |
| d) Envoyer un SMS de confirmation à 3 clients                             | concurence   | le SMS n'a pas besoin de la réponse des clients               |
| e) Se connecter (obtenir un jeton), puis charger son profil avec ce jeton | sequentielle | le profil a besoin de la réponse des jetons                   |
| f) Vérifier le stock de 6 plats avant de valider un panier                | concurence   | le stock n'a pas besoin de la réponse des plats               |

# SEANCE 4 ATELIER 3

## ETAPE 3

| Taille des lots | Duree   | Nbr max de requêtes |
| --------------- | ------- | ------------------- |
| 1               | 9906 ms | 12 requêtes         |
| 4               | 2471 ms | 3 requêtes          |
| 6               | 1642 ms | 2 requêtes          |
| 12              | 835 ms  | 1 requêtes          |
