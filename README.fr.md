<h1 align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/icon.svg" alt="" width="34" height="34" valign="middle">
  dsh-connect-credits
</h1>

<p align="center">
  <a href="README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <a href="README.es.md">Español</a> ·
  <b>Français</b> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.bn.md">বাংলা</a> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ur.md">اردو</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.tr.md">Türkçe</a>
</p>

<p align="center">
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/v/dsh-connect-credits" alt="npm version"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/dm/dsh-connect-credits" alt="npm downloads"></a>
  <img src="https://img.shields.io/badge/read--only-zero%20credentials-brightgreen" alt="read-only">
  <img src="https://img.shields.io/badge/%F0%9F%A5%9A-%E9%A2%86%E9%B8%A1%E8%9B%8B%E5%85%9A%E5%A4%A7%E5%96%9C-brightgreen" alt="领鸡蛋党大喜">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-connect-credits?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-connect-credits" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-connect-credits/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

> **Résumé :** un plugin DeepSeek Harness (DSH) qui rassemble dans un panneau repliable de la barre latérale les crédits, les crédits proches de l’expiration et les quotas des connecteurs WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code ainsi que de `dsh-opencode-go`. Lecture seule : aucun identifiant stocké, aucune automatisation de connexion, aucun point d’accès non authentifié. Installation : `dsh plugin --profile web add dsh-connect-credits -w`.

> À force d’accumuler des œufs gratuits, le plus rageant n’est pas de ne pas en avoir eu, mais d’en avoir récupéré sur tant de comptes qu’on ne voit même pas la date de péremption passer 🧺
>
> Un plugin DSH autonome. Il regroupe dans la barre latérale les crédits et les crédits proches de l’expiration des comptes WorkBuddy, Trae, Qoder, Doubao, Qwen Work et MiniMax Code, ainsi que le quota à trois fenêtres de dsh-opencode-go (5 heures / semaine / mois) : tout au même endroit.

## Points forts

1️⃣ **Les œufs sont dispersés dans plusieurs nids, et chaque nid compte plusieurs comptes** 🧺

Les crédits et les crédits bientôt expirés de chaque compte connecteur sont regroupés par canal → compte : le total et la prochaine expiration sautent aux yeux. Les plugins non installés sont masqués en silence, sans carte vide.

2️⃣ **La vraie perte, c’est quand l’expiration passe inaperçue** 🥚

Le panneau liste, compte par compte, les crédits et ceux qui arrivent à échéance ; les valeurs proches du terme sont en orange. Replié, le panneau se réduit à une seule ligne en forme de pilule ; un clic ouvre le détail.

3️⃣ **Les nids bridés par un quota préviennent à l’avance** ⏳

Le panneau reprend le verdict déjà fourni en amont par le connecteur : débit limité, saturation, file d’attente, épuisement, avec un compte à rebours de rétablissement. La pastille sur la ligne du modèle n’apparaît que lorsque tous les comptes sont réellement inutilisables.

4️⃣ **Les œufs viennent du check-in du connecteur, ce plugin ne les produit pas** 🔒

Seules les routes déjà exposées par le connecteur sont lues : pas de connexion propre, pas de check-in simulé, pas d’identifiants stockés, pas de nouvel accès sans authentification, pas de journalisation.

5️⃣ **On peut aussi compter les œufs depuis le téléphone** 📱

Si dsh-pocket-plugin et dsh-pocket-app sont installés, l’instantané des crédits se synchronise automatiquement vers la colonne de droite sur mobile. Le plugin fonctionne seul et ne dépend pas de dsh-pocket.

6️⃣ **Une bande d’images au-dessus du champ de saisie** 🖼️

Les images produites dans la session s’affichent au-dessus du champ de saisie, sur une rangée de vignettes de 40 px ; un clic ouvre un aperçu en grand dans la page, avec navigation à gauche et à droite, et un bouton les renvoie dans le champ de saisie. Sans image, la bande ne prend aucune place. Elle s’aligne sur le bord intérieur de la carte de saisie et se place à côté de la mascotte du thème ; en cas de collision avec la liste des tâches, elle remonte d’elle-même, et les touchers en dehors des vignettes traversent la bande jusqu’à la liste des sessions en dessous.

7️⃣ **Interface web de DSH peaufinée, surtout sur mobile** ✨

Pilule du champ de saisie sans bordure, barre d’outils allégée sur écran étroit, compteur de mots masqué sur mobile, panneau de crédits déplaçable. L’écran de la liste des modèles y passe aussi : le total de crédits du groupe est accroché à l’en-tête du fournisseur, des pastilles promo sont accrochées en fin de ligne de modèle selon les données de l’amont (`限时免费`, `夜间折扣`, `Free now`), la ligne sélectionnée est surlignée en entier et les mots-clés du nom de modèle sont surlignés selon son propre lexique. Tout cela fonctionne dans le thème par défaut comme dans `dsh-claude-style` : les attributs `data-dsh-claude-*` du thème Claude sont reconnus, tout comme `data-provider-id` / `data-model-id` du thème par défaut. Les attributs liés au thème Claude sont réparés automatiquement par le patch après une mise à jour.

## Captures d’écran

**① Panneau de crédits · canaux et comptes au même endroit**

En bas de la barre latérale, un panneau repliable : total des crédits, crédits proches de l’expiration, regroupement par canal → compte, une ligne par compte avec son montant et son échéance. Replié, il ne reste qu’une ligne en forme de pilule.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="Panneau de crédits dans la barre latérale du bureau : total, prochaine expiration et détail par canal et par compte" width="100%">
</p>

**② Liste des modèles · crédits par groupe, pastilles promo et surlignage de la ligne courante**

À droite de l’en-tête du groupe de fournisseur figure le total de crédits de ce groupe ; en fin de ligne de modèle sont accrochées les pastilles promo de l’amont, et la ligne sélectionnée est surlignée en entier, ce qui montre d’un coup d’œil les paliers gratuits ou remisés.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="Liste des modèles : crédits du groupe WorkBuddy, pastilles gratuité limitée et remise de nuit, surlignage de la ligne courante" width="320">
</p>

**③ Bande d’images et aperçu · voir en grand juste au-dessus du champ de saisie**

Les images de la session s’affichent au-dessus du champ de saisie, sur une rangée de vignettes ; un clic ouvre un aperçu en grand dans la page, avec navigation à gauche et à droite, le bouton d’insertion les renvoie dans le champ de saisie et le bouton de fermeture quitte l’aperçu. Sans image, la bande ne prend aucune place.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="Bande d’images et aperçu : vignettes au-dessus du champ de saisie, aperçu en grand dans la page et bouton d’insertion dans le champ de saisie" width="100%">
</p>

**Mobile · zone de crédits dans la colonne de droite**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="Zone de crédits dans la colonne de droite sur mobile" width="320">
</p>

## Ce qu’il fait

Avec un seul paquet, le bas de la barre latérale gagne un panneau de crédits repliable (une seule ligne en forme de pilule une fois replié). Ouvert, il présente les données par canal → compte → crédits / proche expiration.

- **Sources des données** : les routes de crédits de WorkBuddy, Trae, Qoder, Doubao, Qwen Work et MiniMax Code, le solde du pool de canaux de `channel-pack`, et le quota à trois fenêtres de `dsh-opencode-go` (`rolling` / `weekly` / `monthly`).
- **Champs de quota** : `GET /plugins/dsh-connect-credits/quota` fournit à l’app le quota en lecture seule ; `window.__DCC_CREDITS__.goQuota` synchronise des données de même forme. En cas d’échec de lecture, le champ disparaît entièrement et le consommateur masque la section au lieu d’afficher un 0 factice.
- **Source de vérité de la configuration** : le réglage de surlignage des mots-clés vit dans `$DSH_HOME/dsh-connect-credits/keywords.json` et est partagé par tous les clients. localStorage sert de cache local.
- **Bande d’images de session** : elle lit les blocs d’image des événements de session et récupère les octets via le mécanisme `session.attachment` de l’hôte, sans ouvrir sa propre route HTTP. Déduplication par `attachmentId`, 30 images au maximum ; en cas de collision avec la liste des tâches, la bande remonte d’elle-même. Elle ne capte les clics que sur les vignettes, le reste de sa surface laisse passer le toucher jusqu’à la liste des sessions en dessous.

Les points d’accroche de chaque changement de style sont dans [docs/DETAIL.md](docs/DETAIL.md). La liste des plugins pris en charge et des dépendances se trouve dans la section suivante.

## Prise en charge des plugins et dépendances

Le plugin ne produit pas de données lui-même et ne dessine pas l’interface de l’hôte. Les plugins ci-dessous fournissent les données ou les points d’accroche d’interface. En l’absence d’une dépendance, tout se dégrade de la même façon : masquage silencieux, sans erreur, sans carte vide et sans faux zéros.

**Les trois fonctions de la liste des modèles agissent dans le thème par défaut comme dans `dsh-claude-style`.** Les pastilles promo, les crédits de l’en-tête de groupe de fournisseur et le surlignage des mots-clés du nom de modèle reconnaissent deux DOM : les éléments de ligne de `dsh-claude-style` portent `data-dsh-claude-provider` / `data-dsh-claude-model` (ajoutés à l’exécution par le patch de thème de ce plugin, ils se réparent seuls après une mise à jour du thème) ; dans le thème par défaut, le nœud du nom dans la ligne porte déjà `data-provider-id` / `data-model-id` et l’en-tête de groupe est `[data-menu-group-heading]`, sans patch. Si aucun des deux DOM n’est présent, rien n’est dessiné, pas même un badge vide. **Les autres hacks de style** (repli du compteur de mots de la barre de statistiques de session, recoloration du point d’exécution, etc.) restent injectés uniquement lorsque `dsh-claude-style` est actif. Au changement de thème, les styles injectés et les pastilles et surlignages du cycle précédent sont effacés.

### Sources des crédits et des quotas

| Plugin | Ce qu’il fournit | Ce que lit ce plugin |
| --- | --- | --- |
| `dsh-connect-workbuddy` | Crédits du compte | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` ou `global`), avec crédits, proche expiration, promotions et sondage de limitation de débit |
| `dsh-connect-trae` | Crédits du compte | `GET /plugins/dsh-connect-trae/usage` (`region=cn` ou `ai`) ; la version internationale fonctionne par abonnement, d’où le `—` dans la colonne des crédits |
| `dsh-connect-qoder` | Crédits du compte | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` ou `global`) |
| `dsh-connect-doubao` | Quota d’un seul compte | `GET /plugins/dsh-connect-doubao/quota` ; `available` sert de crédits, `resetsAt` alimente l’info-bulle de réinitialisation |
| `dsh-qwenwork-connect` | Crédits des deux sites, national et international | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl` ; `remaining` sert de crédits, `nickname`/`account` de nom de compte |
| `dsh-connect-minimaxcode` | Solde d’un seul compte MiniMax Code | `GET /plugins/dsh-connect-minimaxcode/status` ; `credits.total` sert de crédits, `expiring` (sous 3 jours) de crédits expirant, le chiffre à 30 jours et `nextExpiryAtMs` alimentant l’indication |
| `dsh-opencode-go` | Quota cyclique à trois fenêtres | Lecture seule de `rolling` / `weekly` / `monthly`, non additionné au pool de crédits ; si une fenêtre manque, tout le bloc n’est pas dessiné |
| `our-free-model` | Canaux de modèles gratuits | Lit le solde du pool de canaux via le RPC `channel-pack`, regroupé par `ofm:<id>` |

### Points d’accroche des styles d’interface

| Plugin | Signal dont il dépend | Ce que ce plugin modifie |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | Pastilles promo sur les lignes de modèle, badge de crédits dans l’en-tête de groupe, surlignage des mots-clés du nom de modèle, repli du compteur de mots de la barre de statistiques de session, interligne des deux lignes de la zone de saisie, point d’exécution aux couleurs du thème |
| `dsh-armory` | Nœud `.dsh-mcp-*` ou clé de palier d’entrée | Retire le bouton flottant `.dsh-mcp-fab` en bas à droite ; si le palier `fab` est l’unique entrée, il est conservé |
| `dsh-task-progress` | `.dtp-overlay` | Remonte la bande d’images en cas de collision avec la liste des tâches |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | Styles réservés au cadre mobile, sans effet sur le bureau |
| `dsh-mobile-plugin` | Blocs d’image des événements de session | La bande récupère les octets des pièces jointes selon ses propres règles, sans ouvrir de route |

### Coopération avec le mobile

| Plugin | Ce qu’il fournit |
| --- | --- |
| `dsh-pocket-plugin` | Agrège côté Node l’instantané des crédits que l’app affiche dans la colonne de droite |
| `dsh-pocket-app` | L’app mobile, qui affiche les crédits et quotas synchronisés |

## Installation

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## En duo avec dsh-pocket

Le plugin fonctionne seul et ne dépend pas de dsh-pocket. Si [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) et [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) sont également installés : ce dépôt expose les champs de quota via `GET /plugins/dsh-connect-credits/quota` et `window.__DCC_CREDITS__.goQuota`, et dsh-pocket-plugin agrège en plus côté Node l’instantané des crédits que l’app affiche dans la colonne de droite. Les trois dépôts partagent le même contrat de champs de quota.

## Prérequis de sécurité

Les données de crédits proviennent des routes de connecteurs sur lesquels l’utilisateur est déjà connecté. Le plugin ne stocke pas d’identifiants de compte et n’ajoute aucun point d’accès sans authentification ; le plan des données de crédits n’est pas journalisé (seuls la relecture des patches de thème et les alertes d’échec produisent des journaux d’exécution).

## Dépôts liés

| Dépôt | Rôle |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | Coque de bureau Tauri et coque native Android |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | Plugin hôte DSH : page de réglages d’accès mobile, proxy local, trois liaisons de connexion |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | Serveur relais auto-hébergé |
| dsh-connect-credits (ce dépôt) | Le plugin des crédits et des styles d’interface |

## Licence

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE).