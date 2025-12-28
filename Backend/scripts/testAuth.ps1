$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
Invoke-WebRequest -Uri 'http://localhost:8000/api/v1/users/login' -Method Post -Body (@{username='testuser'; password='password123'} | ConvertTo-Json) -ContentType 'application/json' -WebSession $session -Verbose
Invoke-RestMethod -Uri 'http://localhost:8000/api/v1/users/current-user' -Method Get -WebSession $session -Verbose