# TL Design

TL Design `0.0.1` 直接从 Ant Design `6.7.3` 的源码构建。上游源码快照保存在 [upstream/ant-design](./upstream/ant-design)，保留原始组件、主题、文档、构建脚本及 MIT 许可证。

## 开发与构建

使用 Node.js 24。

```bash
npm run setup
npm run dev
npm run build
```

开发入口启动上游组件文档。构建使用仓库内的源码和上游编译流程，输出 ESM、CommonJS、TypeScript 声明和 CSS。

## 安装

```bash
pnpm add https://github.com/skylight-f/TL-design/releases/download/v0.0.1/skylight-f-tl-design-0.0.1.tgz
```

```tsx
import { Button, ConfigProvider } from '@skylight-f/tl-design';

export function SaveButton({ onSave }: { onSave: () => void }) {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#6155d8' } }}>
      <Button type="primary" onClick={onSave}>保存</Button>
    </ConfigProvider>
  );
}
```

发布工作流按版本标签构建并上传 GitHub Release 安装包。组件 API 沿用 Ant Design，派生版本号以本仓库的 `package.json` 为准。

[上游版本](https://github.com/ant-design/ant-design/releases/tag/6.7.3) · [MIT 许可证](./LICENSE)
