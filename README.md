# TL Design

TL Design `0.0.1` 使用 Ant Design `6.7.3` 实现 React 基础组件。首次发布提供 `Button`、`Form`、`Form.Item`、`Input`、`Input.TextArea` 和 `Collapse`。组件沿用 Ant Design 的 API 和类型。

## 在项目中使用

```bash
pnpm add https://github.com/skylight-f/TL-design/releases/download/v0.0.1/skylight-f-tl-design-0.0.1.tgz
```

```tsx
import { Button, Form, Input, TLDesignProvider } from '@skylight-f/tl-design';

export function ProjectForm({ save }: { save: (name: string) => void }) {
  return (
    <TLDesignProvider
      appearance="system"
      theme={{ token: { colorPrimary: '#6155d8' } }}
    >
      <Form<{ name: string }>
        layout="vertical"
        onFinish={({ name }) => save(name)}
      >
        <Form.Item
          name="name"
          label="项目名称"
          rules={[{ required: true, message: '请输入项目名称。' }]}
        >
          <Input />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          保存
        </Button>
      </Form>
    </TLDesignProvider>
  );
}
```

`TLDesignProvider` 支持 `light`、`dark` 和 `system`，通过 Ant Design 的主题配置接入品牌色及组件 token。业务的异步提交状态可传给按钮的 `loading`。

## 开发与分发

使用 Node.js 24 开发。

```bash
npm ci
npm run dev
npm run typecheck
npm run build
```

开发入口是组件预览页。发布工作流根据版本标签验证源码、构建并生成 GitHub Release 安装包。安装包使用标准 npm 包格式。

## 授权

TL Design 自有代码使用 GPL-3.0-only。Ant Design 按 MIT 许可分发。[来源与许可证](./NOTICE)
