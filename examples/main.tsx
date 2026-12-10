import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Button,
  Collapse,
  Form,
  Input,
  TLDesignProvider,
  type TLDesignAppearance,
} from '../src/index.js';
import './preview.css';

function ButtonExamples() {
  const [lastAction, setLastAction] = useState('');

  return (
    <section
      className="preview-section"
      id="button"
      aria-labelledby="button-heading"
    >
      <h2 id="button-heading">
        按钮 <code>Button</code>
      </h2>
      <div className="preview-actions">
        <Button type="primary" onClick={() => setLastAction('已触发主要操作')}>
          主要操作
        </Button>
        <Button onClick={() => setLastAction('已触发次要操作')}>
          次要操作
        </Button>
        <Button danger onClick={() => setLastAction('已触发危险操作示例')}>
          危险操作
        </Button>
        <Button size="small" onClick={() => setLastAction('已触发紧凑按钮')}>
          紧凑
        </Button>
        <Button disabled>已禁用</Button>
      </div>
      <p className="preview-status" role="status">
        {lastAction}
      </p>
    </section>
  );
}

type ExampleValues = { name: string; note?: string };

function FormExample() {
  const activeSubmission = useRef(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');

  async function submit({ name }: ExampleValues) {
    if (activeSubmission.current) return;
    activeSubmission.current = true;
    setSaving(true);
    setStatus('');
    try {
      // 预览用一段延时展示提交状态。
      await new Promise<void>((resolve) => window.setTimeout(resolve, 600));
      setStatus(`已完成「${name.trim()}」的示例提交。`);
    } finally {
      activeSubmission.current = false;
      setSaving(false);
    }
  }

  return (
    <section
      className="preview-section"
      id="form"
      aria-labelledby="form-heading"
    >
      <h2 id="form-heading">
        表单与折叠 <code>Form / Collapse</code>
      </h2>
      <Form<ExampleValues>
        name="example"
        className="preview-form"
        layout="vertical"
        onFinish={submit}
      >
        <Form.Item
          name="name"
          label="名称"
          rules={[
            { required: true, whitespace: true, message: '请输入名称。' },
          ]}
        >
          <Input placeholder="例如：组件库" />
        </Form.Item>
        <Collapse
          items={[
            {
              key: 'note',
              label: '备注',
              children: (
                <Form.Item name="note" label="备注内容">
                  <Input.TextArea rows={3} />
                </Form.Item>
              ),
            },
          ]}
        />
        <div className="preview-actions">
          <Button
            htmlType="submit"
            type="primary"
            loading={saving}
            disabled={saving}
          >
            {saving ? '提交中…' : '提交示例'}
          </Button>
        </div>
        <p className="preview-status" role="status">
          {status}
        </p>
      </Form>
    </section>
  );
}

function Preview() {
  const [appearance, setAppearance] = useState<TLDesignAppearance>('system');

  return (
    <TLDesignProvider appearance={appearance}>
      <header className="preview-header">
        <div className="preview-header-inner">
          <a className="preview-brand" href="#top">
            TL Design
          </a>
          <nav aria-label="组件">
            <a href="#button">按钮</a>
            <a href="#form">表单与折叠</a>
          </nav>
          <label className="preview-appearance">
            外观
            <select
              value={appearance}
              onChange={(event) => {
                const value = event.currentTarget.value as TLDesignAppearance;
                document.documentElement.dataset.tlTheme = value;
                setAppearance(value);
              }}
            >
              <option value="system">跟随系统</option>
              <option value="light">浅色</option>
              <option value="dark">深色</option>
            </select>
          </label>
        </div>
      </header>
      <main id="top" className="preview-main">
        <h1>组件预览</h1>
        <div className="preview-sections">
          <ButtonExamples />
          <FormExample />
        </div>
      </main>
    </TLDesignProvider>
  );
}

createRoot(document.getElementById('root')!).render(<Preview />);
