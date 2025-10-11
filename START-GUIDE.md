# 🚀 Reactive Resume - Start Guide

## Cách Chạy Frontend và Backend

### 1. Mở Terminal Mới
Mở một terminal window mới (không sử dụng terminal hiện tại vì có vấn đề)

### 2. Start Docker Services
```bash
cd /Volumes/Data/digisource/reactive-resume
docker compose -f compose.dev.yml up -d
```

### 3. Start Reactive Resume App
```bash
cd /Volumes/Data/digisource/reactive-resume
pnpm dev
```

## 📍 Access Points

Sau khi chạy thành công, bạn sẽ có:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3100
- **Minio Console**: http://localhost:9001
- **Adminer (DB)**: http://localhost:5555

## 🔧 Alternative: Chạy Riêng Biệt

### Terminal 1 - Backend
```bash
cd /Volumes/Data/digisource/reactive-resume
pnpm --filter server dev
```

### Terminal 2 - Frontend
```bash
cd /Volumes/Data/digisource/reactive-resume
pnpm --filter client dev
```

## 🐛 Troubleshooting

### Nếu gặp lỗi Port đã được sử dụng:
```bash
# Kiểm tra port
lsof -i :3000
lsof -i :3100

# Kill process nếu cần
kill -9 <PID>
```

### Nếu gặp lỗi Dependencies:
```bash
cd /Volumes/Data/digisource/reactive-resume
pnpm install
```

### Nếu gặp lỗi Database:
```bash
cd /Volumes/Data/digisource/reactive-resume
pnpm prisma generate
pnpm prisma db push
```

## 📋 Services Status

### Docker Services
- **Minio**: Storage cho avatars và PDFs
- **Chrome**: PDF generation
- **Adminer**: Database management

### App Services
- **Frontend**: React app tại port 3000
- **Backend**: NestJS API tại port 3100
- **Database**: MySQL tại port 3306

## 🎯 Test Steps

1. **Truy cập** http://localhost:3000
2. **Tạo tài khoản** mới
3. **Tạo resume** đầu tiên
4. **Test PDF export**
5. **Kiểm tra API** tại http://localhost:3100

## 📞 Support

Nếu gặp vấn đề:
1. Kiểm tra logs trong terminal
2. Kiểm tra Docker: `docker ps`
3. Kiểm tra database trong Adminer
4. Restart services nếu cần

