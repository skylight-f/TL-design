import { cpSync, mkdirSync, rmSync } from 'node:fs';

const repository = new URL('../', import.meta.url);
const upstream = new URL('upstream/ant-design/', repository);

for (const directory of ['es', 'lib']) {
  const destination = new URL(directory, repository);
  rmSync(destination, { recursive: true, force: true });
  cpSync(new URL(directory, upstream), destination, { recursive: true });
}

const distribution = new URL('dist/', repository);
rmSync(distribution, { recursive: true, force: true });
mkdirSync(distribution);
for (const stylesheet of ['antd.css', 'reset.css']) {
  cpSync(new URL(`components/style/${stylesheet}`, upstream), new URL(stylesheet, distribution));
}
