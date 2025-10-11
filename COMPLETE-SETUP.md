# 🚀 Reactive Resume - Complete Setup Guide

## Tự Động Chạy Tất Cả Services

### 1. Mở Terminal Mới
Mở một terminal window mới và chạy:

```bash
cd /Volumes/Data/digisource/reactive-resume
chmod +x *.sh
./start-all-services.sh
```

### 2. Hoặc Chạy Từng Bước

#### Bước 1: Start Docker Services
```bash
cd /Volumes/Data/digisource/reactive-resume
docker compose -f compose.dev.yml up -d
```

#### Bước 2: Kiểm tra Docker Services
```bash
docker ps
```
Bạn sẽ thấy:
- `reactive-resume-minio-1` - Storage service
- `reactive-resume-chrome-1` - PDF generation
- `reactive-resume-adminer-1` - Database management

#### Bước 3: Install Dependencies
```bash
cd /Volumes/Data/digisource/reactive-resume
pnpm install
```

#### Bước 4: Setup Database
```bash
pnpm prisma generate
pnpm prisma db push
```

#### Bước 5: Start App
```bash
pnpm dev
```

## 📍 Services Status Check

### Docker Services
```bash
docker ps
```
**Expected output:**
```
NAMES                           STATUS              PORTS
reactive-resume-minio-1         Up 2 minutes        0.0.0.0:9000->9000/tcp, 0.0.0.0:9001->9001/tcp
reactive-resume-chrome-1        Up 2 minutes        0.0.0.0:3200->3000/tcp
reactive-resume-adminer-1       Up 2 minutes        0.0.0.0:5555->8080/tcp
```

### Node Processes
```bash
ps aux | grep -E "(node|pnpm)" | grep -v grep
```
**Expected output:**
```
user 12345 ... pnpm dev
user 12346 ... node .../server/dist/main.js
user 12347 ... node .../client/dist/main.js
```

## 🌐 Access Points

Sau khi tất cả services chạy thành công:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3100
- **Minio Console**: http://localhost:9001
- **Adminer (DB)**: http://localhost:5555

## 🔧 Troubleshooting

### Nếu Docker services không chạy:
```bash
docker compose -f compose.dev.yml down
docker compose -f compose.dev.yml up -d
```

### Nếu App không start:
```bash
pnpm install
pnpm prisma generate
pnpm prisma db push
pnpm dev
```

### Nếu Port bị conflict:
```bash
lsof -i :3000
lsof -i :3100
kill -9 <PID>
```

## 🎯 Test Steps

1. **Truy cập Frontend**: http://localhost:3000
2. **Tạo tài khoản** mới
3. **Tạo resume** đầu tiên
4. **Test PDF export**
5. **Kiểm tra API**: http://localhost:3100
6. **Kiểm tra Database**: http://localhost:5555

## 📊 Services Checklist

- [ ] Docker services running (minio, chrome, adminer)
- [ ] Node processes running (frontend, backend)
- [ ] Frontend accessible at :3000
- [ ] Backend API accessible at :3100
- [ ] Database connected
- [ ] PDF generation working

## 🚨 Common Issues

### TypeScript Errors
```bash
pnpm prisma generate
pnpm prisma db push
```

### Port Already in Use
```bash
lsof -i :3000
kill -9 <PID>
```

### Database Connection Issues
```bash
pnpm prisma db push
```

## 📞 Support

Nếu vẫn gặp vấn đề:
1. Kiểm tra logs: `docker logs <container_name>`
2. Kiểm tra processes: `ps aux | grep node`
3. Restart toàn bộ: `./start-all-services.sh`

