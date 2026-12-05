# Prints a unique plan path under the temp directory: <prefix>-<4 base32 chars>\plan.json
# The suffix comes from a cryptographic random source, never from the model.
[CmdletBinding()]
param(
    [Parameter(Mandatory, Position = 0)]
    [string]$Prefix
)

$alphabet = "abcdefghijklmnopqrstuvwxyz234567"

function New-Suffix {
    $chars = foreach ($i in 1..4) {
        $alphabet[[System.Security.Cryptography.RandomNumberGenerator]::GetInt32($alphabet.Length)]
    }
    -join $chars
}

do {
    $directory = Join-Path ([System.IO.Path]::GetTempPath()) "$Prefix-$(New-Suffix)"
} while (Test-Path -LiteralPath $directory)

Join-Path $directory 'plan.json'
