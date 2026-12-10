'use client';

import { ConfigProvider, theme, type ThemeConfig } from 'antd';
import { useSyncExternalStore, type ReactNode } from 'react';

export type TLDesignAppearance = 'light' | 'dark' | 'system';

export type TLDesignProviderProps = {
  children: ReactNode;
  appearance?: TLDesignAppearance;
  theme?: Omit<ThemeConfig, 'algorithm'>;
};

const darkPreference = '(prefers-color-scheme: dark)';

function subscribeToAppearance(update: () => void): () => void {
  const query = window.matchMedia(darkPreference);
  query.addEventListener('change', update);
  return () => query.removeEventListener('change', update);
}

function getSystemAppearance(): boolean {
  return window.matchMedia(darkPreference).matches;
}

function getServerAppearance(): boolean {
  return false;
}

export function TLDesignProvider({
  children,
  appearance = 'system',
  theme: overrides,
}: TLDesignProviderProps) {
  const systemDark = useSyncExternalStore(
    subscribeToAppearance,
    getSystemAppearance,
    getServerAppearance,
  );
  const dark = appearance === 'system' ? systemDark : appearance === 'dark';
  return (
    <ConfigProvider
      prefixCls="tl"
      theme={{
        ...overrides,
        algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      {children}
    </ConfigProvider>
  );
}
