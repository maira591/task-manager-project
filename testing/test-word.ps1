Add-Type -AssemblyName System.Drawing
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
$doc = $word.Documents.Add()
$selection = $word.Selection

# Test: Check if Style.Item(-2) works
try {
    $s = $doc.Styles.Item(-2)
    Write-Host "Styles.Item(-2) OK: $($s.NameLocal)"
} catch {
    Write-Host "ERROR Styles.Item(-2): $($_.Exception.Message)"
}

# Test: Try assigning style
try {
    $s = $doc.Styles.Item(-2)
    $selection.Style = $s
    Write-Host "Style assignment with object OK"
} catch {
    Write-Host "ERROR Style assignment with object: $($_.Exception.Message)"
}

# Test: Try with integer
try {
    $selection.Style = -2
    Write-Host "Style assignment with -2 integer OK"
} catch {
    Write-Host "ERROR with -2 integer: $($_.Exception.Message)"
}

# Test: TypeText after style
try {
    $selection.Style = $doc.Styles.Item(-2)
    $selection.TypeText("TEST HEADING 1")
    Write-Host "Heading 1 text works OK"
} catch {
    Write-Host "ERROR heading text: $($_.Exception.Message)"
}

# Test: Insert page break and then apply heading
try {
    $selection.InsertBreak(7)
    $selection.TypeParagraph()
    $selection.Style = $doc.Styles.Item(-2)
    $selection.TypeText("HEADING AFTER BREAK")
    Write-Host "Heading after break OK"
} catch {
    Write-Host "ERROR heading after break: $($_.Exception.Message)"
}

$doc.Close($false)
$word.Quit()
Write-Host "ALL TESTS DONE"
