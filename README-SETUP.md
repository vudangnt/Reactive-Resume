# Reactive Resume Setup Guide

## 🚀 Quick Start

### 1. Start Docker Services
```bash
cd /Volumes/Data/digisource/reactive-resume
docker compose -f compose.dev.yml up -d
```

### 2. Start Reactive Resume App
```bash
cd /Volumes/Data/digisource/reactive-resume
pnpm dev
```

## 📍 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3100
- **Minio Console**: http://localhost:9001
- **Adminer (DB)**: http://localhost:5555
- **Chrome Debug**: ws://localhost:3200

## 🔧 Services

### Minio (Storage)
- **Port**: 9000 (API), 9001 (Console)
- **Credentials**: minioadmin / minioadmin
- **Purpose**: Store avatars, resume PDFs

### Chrome (PDF Generation)
- **Port**: 3200
- **Purpose**: Generate PDFs from HTML

### Adminer (Database Management)
- **Port**: 5555
- **Database**: reactive_resume
- **Credentials**: root / (empty)

## 🗄️ Database

- **Type**: MySQL
- **Host**: 127.0.0.1:3306
- **Database**: reactive_resume
- **Schema**: Updated for MySQL compatibility

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Check what's using the port
lsof -i :3000
lsof -i :3100
lsof -i :9000
lsof -i :3200

# Kill process if needed
kill -9 <PID>
```

### Docker Issues
```bash
# Stop all containers
docker compose -f compose.dev.yml down

# Remove volumes if needed
docker volume prune

# Start fresh
docker compose -f compose.dev.yml up -d
```

### Database Issues
```bash
# Reset database
cd /Volumes/Data/digisource/reactive-resume
pnpm prisma db push --force-reset
```

### App Won't Start
```bash
# Install dependencies
pnpm install

# Generate Prisma client
pnpm prisma generate

# Start development server
pnpm dev
```

## 📋 Environment Variables

The app uses these environment variables (in .env):

```env
DATABASE_URL=mysql://root:@127.0.0.1:3306/reactive_resume
STORAGE_ENDPOINT=localhost
STORAGE_PORT=9000
STORAGE_ACCESS_KEY=minioadmin
STORAGE_SECRET_KEY=minioadmin
CHROME_URL=ws://localhost:3200
PUBLIC_URL=http://localhost:3000
PUBLIC_SERVER_URL=http://localhost:3100
```

## 🎯 Next Steps

1. **Test the app**: Create an account and build a resume
2. **Test PDF export**: Generate a PDF from a resume
3. **Integration**: Use the API to integrate with DigiPool

## 📞 Support

If you encounter issues:
1. Check the logs: `docker logs <container_name>`
2. Verify all services are running: `docker ps`
3. Check database connection in Adminer
4. Verify ports are not blocked

