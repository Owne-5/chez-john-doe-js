# SEANCE 3 EXERCICE

## ATELIER 1 ETAPE 2 - Ordre.js

**Reponse**

<table>
  <tr>
    <th>No</th>
    <th>Ma prévision</th>
    <th>Résultat réel</th>
    <th>Explication</th>
  </tr>
  <tr>
    <td>1</td>
    <td>A, D, C, B</td>
    <td>A, D, C, B</td>
    <td rowspan="6">
      Les instructions synchrones s'exécutent d'abord,
      puis les microtâches (promesses), et enfin les macrotâches
      (setTimeout).
    </td>
  </tr>
  <tr><td>2</td><td>1, 3, 2</td><td>1, 3, 2</td></tr>
  <tr><td>3</td><td>debut, fin, then1, then 2</td><td>debut, fin, then1, then 2</td></tr>
  <tr><td>4</td><td>avant, f1, apres, f2</td><td>avant, f1, apres, f2</td></tr>
  <tr><td>5</td><td>X, Y, Z</td><td>X, Y, Z</td></tr>
  <tr><td>6</td><td>go, fini, await, timeout 0, timeout 100</td><td>go, fini, await, timeout 0, timeout 100</td></tr>
</table>

## ATELIER 3 ETAPE 1 - api.js

**Observation**

| Adresse                            | Type d'erreur | Message affiche                               |
| ---------------------------------- | ------------- | --------------------------------------------- |
| `/api/plats/ZZZ`                   | 404           | Plat introuvable                              |
|  `/api/erreur`                     | 500 et +      | Le service a un problème, réessayez plus tard |
|  `/api/pas-du-json`                | SyntaxeError` | Réponse illisible du serveur                  |
| `http://localhost:3999/api/plats`  | TypeError     | Impossible de joindre le serveur              |
