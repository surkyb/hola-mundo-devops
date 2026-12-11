# Hola Mundo DevOps

App web en Node.js, sin dependencias, con un ciclo de CI/CD completo. Práctica de DevOps (ITLA).

- App en producción: https://hola-mundo-devops-latest-jxmz.onrender.com
- Imagen en Docker Hub: https://hub.docker.com/r/surky/hola-mundo-devops

## Pipeline

Cada `git push` a `main` ejecuta [`.github/workflows/cicd.yml`](.github/workflows/cicd.yml):

1. Corre la prueba (`node --test`).
2. Construye la imagen con el `Dockerfile`.
3. La sube a Docker Hub.
4. Pide a Render que despliegue esa versión.

## Ejecutar en local

```bash
docker build -t hola-mundo-devops .
docker run -p 3000:3000 hola-mundo-devops
```

Luego abre http://localhost:3000
