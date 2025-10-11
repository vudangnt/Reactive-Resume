# 🚀 Reactive Resume - Auto Start Final Guide

## Tự Động Chạy Cho Đến Khi Tất Cả Services Sẵn Sàng

### 1. Mở Terminal Mới
Mở một terminal window mới và chạy:

```bash
cd /Volumes/Data/digisource/reactive-resume
chmod +x *.sh
./auto-run-until-ready.sh
```

### 2. Script Sẽ Tự Động:

1. ✅ **Clean up** - Kill existing processes
2. ✅ **Start Docker** - Minio, Chrome, Adminer
3. ✅ **Install dependencies** - pnpm install
4. ✅ **Generate Prisma** - database client
5. ✅ **Update database** - schema
6. ✅ **Start app** - cả frontend và backend
7. ✅ **Monitor services** - kiểm tra liên tục
8. ✅ **Auto restart** - nếu services dừng

### 3. Script Sẽ Kiểm Tra:

- **Docker services** đang chạy
- **Frontend** accessible tại :3000
- **Backend** accessible tại :3100
- **Database** connected

### 4. Nếu Services Không Sẵn Sàng:

Script sẽ tự động retry tối đa 10 lần cho đến khi tất cả services chạy thành công.

## 📍 Access Points

Sau khi tất cả services chạy thành công:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3100
- **Minio Console**: http://localhost:9001
- **Adminer (DB)**: http://localhost:5555

## 🔧 Alternative Scripts

### Quick Start (không monitor):
```bash
./start-and-monitor.sh
```

### Manual Start:
```bash
docker compose -f compose.dev.yml up -d
pnpm dev
```

## 🎯 Success Indicators

### Docker Services:
```bash
docker ps
```
**Expected:**
```
NAMES                           STATUS              PORTS
reactive-resume-minio-1         Up 2 minutes        0.0.0.0:9000->9000/tcp
reactive-resume-chrome-1        Up 2 minutes        0.0.0.0:3200->3000/tcp
reactive-resume-adminer-1       Up 2 minutes        0.0.0.0:5555->8080/tcp
```

### Node Processes:
```bash
ps aux | grep -E "(node|pnpm)" | grep -v grep
```
**Expected:**
```
user 12345 ... pnpm dev
user 12346 ... node .../server/dist/main.js
user 12347 ... node .../client/dist/main.js
```

### Port Check:
```bash
curl -s http://localhost:3000 | head -5
curl -s http://localhost:3100 | head -5
```

## 🐛 Troubleshooting

### Nếu script không chạy:
```bash
chmod +x *.sh
./auto-run-until-ready.sh
```

### Nếu services không start:
```bash
docker compose -f compose.dev.yml down
docker compose -f compose.dev.yml up -d
pnpm dev
```

### Nếu port bị conflict:
```bash
lsof -i :3000
lsof -i :3100
kill -9 <PID>
```

## 🎉 Success Message

Khi tất cả services chạy thành công, bạn sẽ thấy:

```
✅ SUCCESS! All services are running!
======================================
Frontend: http://localhost:3000
Backend: http://localhost:3100
Minio Console: http://localhost:9001
Adminer (DB): http://localhost:5555
======================================
🎉 Reactive Resume is ready to use!
```

## 📞 Support

Nếu vẫn gặp vấn đề:
1. Kiểm tra logs trong terminal
2. Kiểm tra Docker: `docker ps`
3. Kiểm tra processes: `ps aux | grep node`
4. Restart toàn bộ: `./auto-run-until-ready.sh`

