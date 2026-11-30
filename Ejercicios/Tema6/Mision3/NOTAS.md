# Probar la API con curl

Con `npm run dev` en marcha. En PowerShell las comillas del JSON dan problemas: ejecuta los comandos en Git Bash.

Listar las visitas:

```bash
curl http://localhost:3000/api/visitas
```

Crear una visita (201):

```bash
curl -i -X POST http://localhost:3000/api/visitas -H "Content-Type: application/json" -d '{"autor":"Ada","mensaje":"Hola desde curl"}'
```

Faltan campos (400):

```bash
curl -i -X POST http://localhost:3000/api/visitas -H "Content-Type: application/json" -d '{"autor":"Ada"}'
```

La visita creada aparece en `/visitas` al recargar. Los datos están en memoria: se pierden al reiniciar el servidor.
