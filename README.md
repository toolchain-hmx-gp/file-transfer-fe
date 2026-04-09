# 大文件传输系统 (Large File Transfer)

一个支持大文件分片上传的 Web 应用，采用 Vue 3 + Tailwind CSS 构建。

## 功能特性

- ✅ 文件选择与验证（最大 1GB）
- ✅ 分片上传（10MB 分片大小）
- ✅ 实时上传进度显示
- ✅ 上传取消功能
- ✅ 上传历史记录（本地存储）
- ✅ 错误处理与提示
- ✅ 浅色玻璃态设计风格
- ⏳ 暂停/继续上传（UI 仅展示）
- ⏳ 下载/删除历史记录（UI 仅展示）

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue | 3.x | 前端框架 |
| Vue Router | 4.x | 路由管理 |
| Tailwind CSS | 3.x | 样式框架 |
| Vite | 5.x | 构建工具 |

## 项目结构

```
file-transfer-fe/
├── src/
│   ├── components/          # 组件
│   │   ├── NavigationSidebar.vue
│   │   ├── UploadCard.vue
│   │   ├── UploadButton.vue
│   │   ├── UploadProgress.vue
│   │   ├── UploadHistory.vue
│   │   ├── HistoryItem.vue
│   │   └── ErrorMessage.vue
│   ├── composables/         # 组合式函数
│   │   ├── useChunkedUpload.js
│   │   ├── useErrorHandling.js
│   │   └── useUploadHistory.js
│   ├── services/            # API 服务
│   │   └── fileUploadService.js
│   ├── views/               # 页面
│   │   └── FileUploadPage.vue
│   ├── router/              # 路由配置
│   │   └── index.js
│   ├── styles/              # 全局样式
│   │   └── main.css
│   ├── App.vue
│   └── main.js
├── openspec/              # OpenSpec 变更管理
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
└── package.json
```

## 开发环境

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

应用将在 `http://localhost:5173` 运行。

## 生产构建

```bash
npm run build
```

构建产物在 `dist/` 目录。

## 预览生产构建

```bash
npm run serve
```

## API 接口

### 分片上传
```
POST /api/file/chunk
Content-Type: multipart/form-data

参数:
- file: File/Blob (分片数据)
- file_name: string (原始文件名)
- chunk_index: int (当前分片索引，从 0 开始)
- total_chunks: int (总分片数量)
```

### 文件合并
```
POST /api/file/merge
Content-Type: application/json

请求体:
{
  "fileName": "example.zip",
  "totalChunks": 10
}
```

### 文件下载
```
GET /uploads/{file_name}
```

## 设计系统

| 颜色 | 用途 |
|------|------|
| `#0891B2` | Primary |
| `#22D3EE` | Secondary |
| `#22C55E` | CTA |
| `#ECFEFF` | Background |
| `#164E63` | Text Dark |

字体：Inter (Google Fonts)

样式：浅色玻璃态 (Glassmorphism)
- 背景：`bg-white/60-80`
- 模糊：`backdrop-blur-md`
- 边框：`border-white/20`
- 阴影：`shadow-lg`

## CORS 配置

### 开发环境
前端已配置 Vite 代理，自动转发请求到后端 `http://localhost:8000`，无需额外配置。

### 生产环境
需要配置后端 CORS 或使用 Nginx 反向代理。

#### 后端 CORS 配置示例

**FastAPI:**
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

**Express:**
```javascript
const cors = require('cors')
app.use(cors({
  origin: true,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}))
```

## 浏览器支持

- Chrome/Edge (最新版本)
- Firefox (最新版本)
- Safari (最新版本)

## 许可证

MIT

## 作者

Generated with Claude Code
