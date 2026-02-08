$css = Get-Content "style.css" -Raw
$colors = [regex]::Matches($css, "#[0-9a-fA-F]{6}") | Select-Object Value | Group-Object Value | Sort-Object Count -Descending | Select-Object -First 20
$fonts = [regex]::Matches($css, "font-family:[^;\}]+") | Select-Object Value | Group-Object Value | Sort-Object Count -Descending | Select-Object -First 20

Write-Host "--- COLORS ---"
$colors | ForEach-Object { Write-Host "$($_.Name): $($_.Count)" }

Write-Host "--- FONTS ---"
$fonts | ForEach-Object { Write-Host "$($_.Name): $($_.Count)" }
