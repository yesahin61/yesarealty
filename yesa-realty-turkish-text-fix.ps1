$ErrorActionPreference = 'Stop'
$root = Join-Path $HOME 'Desktop\yesa-realty'
$src = Join-Path $root 'src'

if (-not (Test-Path $src)) {
    throw "Proje kaynak klasoru bulunamadi: $src"
}

# UTF-8 dosyalarinda yanlis karakter olarak kaydedilmis Turkce harfleri duzeltir.
# Yalnizca src altindaki kod/metin dosyalarina uygulanir.
$replacements = [ordered]@{
    'Ã‡' = 'Ç'
    'Ãœ' = 'Ü'
    'Ã–' = 'Ö'
    'Äž' = 'Ğ'
    'Åž' = 'Ş'
    'Ã§' = 'ç'
    'Ã¼' = 'ü'
    'Ã¶' = 'ö'
    'ÄŸ' = 'ğ'
    'ÅŸ' = 'ş'
    'Ä±' = 'ı'
    'Ä°' = 'İ'
    'â€™' = '’'
    'â€œ' = '“'
    'â€' = '”'
    'â€“' = '–'
    'â€”' = '—'
    '&#x20;' = ' '
}

$utf8 = [System.Text.UTF8Encoding]::new($false)
$extensions = @('.tsx', '.ts', '.jsx', '.js', '.css', '.html', '.json')
$changed = @()

Get-ChildItem -Path $src -Recurse -File | Where-Object { $extensions -contains $_.Extension.ToLowerInvariant() } | ForEach-Object {
    $path = $_.FullName
    $content = [System.IO.File]::ReadAllText($path, $utf8)
    $updated = $content

    foreach ($bad in $replacements.Keys) {
        $updated = $updated.Replace($bad, $replacements[$bad])
    }

    if ($updated -cne $content) {
        [System.IO.File]::WriteAllText($path, $updated, $utf8)
        $changed += $path
    }
}

if ($changed.Count -eq 0) {
    Write-Host 'Kaynak dosyalarda bilinen karakter bozulmasi bulunamadi.' -ForegroundColor Yellow
    Write-Host 'Metin tarayicida hala bozuksa, sonraki adimda ilgili sayfanin dosyasini ayri inceleyecegiz.'
} else {
    Write-Host 'Turkce karakter duzeltmesi tamamlandi.' -ForegroundColor Green
    Write-Host "Duzeltilen dosya sayisi: $($changed.Count)"
    $changed | ForEach-Object { Write-Host " - $_" }
}

Write-Host 'Tarayicida Ctrl + F5 ile yenile.' -ForegroundColor Cyan
