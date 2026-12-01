# telecharger-photos.ps1 — télécharge les 37 photographies Unsplash des cartes produits dans images/cartes/
# Utilisation (Windows) : clic droit sur ce fichier > "Exécuter avec PowerShell", ou dans un terminal ouvert dans ce dossier :
#   powershell -ExecutionPolicy Bypass -File .\telecharger-photos.ps1
# Ensuite, envoyer le dossier images/cartes/ sur GitHub. Sans ce dossier, le site affiche les mêmes photos directement depuis Unsplash.
$ErrorActionPreference = "Continue"
Set-Location -Path $PSScriptRoot
New-Item -ItemType Directory -Force -Path "images/cartes" | Out-Null
$photos = @(
  @("images/cartes/1-1_pommes-rouges.jpg", "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/1-2_etal-legumes.jpg", "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/1-3_tomates.jpg", "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/1-4_carottes.jpg", "https://images.unsplash.com/photo-1556934776-9ce92a5ce665?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/1-5_oranges.jpg", "https://images.unsplash.com/photo-1648989976792-5a58bdd3ad05?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/1-6_citrons.jpg", "https://images.unsplash.com/photo-1432457990754-c8b5f21448de?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/1-7_legumes-verts.jpg", "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/1-8_poivrons.jpg", "https://images.unsplash.com/photo-1774712471470-5aa92dfc94ae?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/1-9_fruits-marche.jpg", "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-1_pates.jpg", "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-2_riz.jpg", "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-3_bocaux-sauce.jpg", "https://images.unsplash.com/photo-1598103466091-d1e35f5822c7?w=800&h=600&fit=crop&q=75&fm=jpg&crop=bottom"),
  @("images/cartes/2-4_huile.jpg", "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-5_sauce-tomate.jpg", "https://images.unsplash.com/photo-1752627559682-9b7f0f0ded4e?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-6_epices.jpg", "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-7_farine.jpg", "https://images.unsplash.com/photo-1549590143-d5855148a9d5?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-8_cannelle-epices.jpg", "https://images.unsplash.com/photo-1581600140682-d4e68c8cde32?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-9_bocaux.jpg", "https://images.unsplash.com/photo-1640348784724-93f7b14d8047?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-10_entrepot.jpg", "https://images.unsplash.com/photo-1785332976732-df01aa7b2fc2?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/2-11_fruits-secs.jpg", "https://images.unsplash.com/photo-1784741924166-af7f9f220afc?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-1_boucherie.jpg", "https://images.unsplash.com/photo-1584048603508-4b31894439a9?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-2_poissons.jpg", "https://images.unsplash.com/photo-1507991426709-5bbee2c6a189?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-3_dressage.jpg", "https://images.unsplash.com/photo-1775513153018-0c7ac7899751?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-4_sauce-viande.jpg", "https://images.unsplash.com/photo-1663530761401-15eefb544889?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-5_assiette.jpg", "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-6_fromages.jpg", "https://images.unsplash.com/photo-1770833255726-5db635f26abd?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-7_fruits-de-mer.jpg", "https://images.unsplash.com/photo-1775476794742-00e59e943219?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-8_lait.jpg", "https://images.unsplash.com/photo-1523473827533-2a64d0d36748?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-9_saumon.jpg", "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/3-10_charcuterie.jpg", "https://images.unsplash.com/photo-1688895061981-4f7b10d4e4da?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/4-1_casseroles.jpg", "https://images.unsplash.com/photo-1588416820614-f8d6ac6cea56?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/4-2_couteaux.jpg", "https://images.unsplash.com/photo-1780761423578-378dea8c11af?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/4-3_ustensiles.jpg", "https://images.unsplash.com/photo-1749478072094-d21cb929490c?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/rayon-1.jpg", "https://images.unsplash.com/photo-1632776350300-11016768b521?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/rayon-2.jpg", "https://images.unsplash.com/photo-1784501025488-001592b6ee31?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/rayon-3.jpg", "https://images.unsplash.com/photo-1764207594001-32e4519ebf5d?w=800&h=600&fit=crop&q=75&fm=jpg"),
  @("images/cartes/rayon-4.jpg", "https://images.unsplash.com/photo-1589109807644-924edf14ee09?w=800&h=600&fit=crop&q=75&fm=jpg")
)
$ok = 0
foreach ($p in $photos) {
  try { Invoke-WebRequest -Uri $p[1] -OutFile $p[0] -UseBasicParsing; $ok++; Write-Host "OK  $($p[0])" }
  catch { Write-Host "ERREUR  $($p[0]) : $($_.Exception.Message)" -ForegroundColor Red }
}
Write-Host "$ok / $($photos.Count) photos téléchargées dans images/cartes/"
Read-Host "Appuyez sur Entrée pour fermer"
