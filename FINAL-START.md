# 🚀 Reactive Resume - Final Start Guide

## Tự Động Chạy Tất Cả

### 1. Mở Terminal Mới
Mở một terminal window mới và chạy:

```bash
cd /Volumes/Data/digisource/reactive-resume
chmod +x *.sh
./auto-start.sh
```

### 2. Hoặc Chạy Thủ Công
```bash
cd /Volumes/Data/digisource/reactive-resume

# Start Docker services
docker compose -f compose.dev.yml up -d

# Wait for services
sleep 10

# Start app
pnpm dev
```

## 📍 Access Points

Sau khi chạy thành công:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3100
- **Minio Console**: http://localhost:9001
- **Adminer (DB)**: http://localhost:5555

## 🔧 Scripts Available

- `auto-start.sh` - Tự động chạy tất cả (recommended)
- `run-now.sh` - Chạy nhanh
- `start-fullstack.sh` - Chạy với logging chi tiết

## 🐛 Troubleshooting

### Nếu gặp lỗi TypeScript:
```bash
cd /Volumes/Data/digisource/reactive-resume
pnpm prisma generate
pnpm prisma db push
```

### Nếu gặp lỗi Port:
```bash
lsof -i :3000
lsof -i :3100
kill -9 <PID>
```

### Nếu gặp lỗi Docker:
```bash
docker compose -f compose.dev.yml down
docker compose -f compose.dev.yml up -d
```

## 🎯 Test Steps

1. **Truy cập** http://localhost:3000
2. **Tạo tài khoản** mới
3. **Tạo resume** đầu tiên
4. **Test PDF export**
5. **Kiểm tra API** tại http://localhost:3100

## 📞 Support

Nếu vẫn gặp vấn đề:
1. Kiểm tra logs trong terminal
2. Kiểm tra Docker: `docker ps`
3. Kiểm tra database trong Adminer
4. Restart toàn bộ: `./auto-start.sh`

