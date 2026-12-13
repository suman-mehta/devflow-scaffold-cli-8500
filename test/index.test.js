import test from 'node:test';
import assert from 'node:assert/strict';
import { writeFile, readFile, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { cwd } from 'node:process';

test('devflow init creates project structure', async (t) => {
  const projectName = 'sample-app';
  const projectPath = resolve(cwd(), projectName);
  await rm(projectPath, { recursive: true, force: true });

  const result = spawnSync('node', [resolve(cwd(), 'src/index.js'), 'init', projectName], {
    stdio: 'pipe',
    encoding: 'utf8'
  });
  assert.equal(result.status, 0, 'CLI should exit with 0');
  const indexContent = await readFile(resolve(projectPath, 'index.js'), 'utf8');
  assert.match(indexContent, /Hello from sample-app/);
  await rm(projectPath, { recursive: true, force: true });
});

test('devflow run executes script from config', async (t) => {
  const configPath = resolve(cwd(), '.devflowrc.json');
  const scriptName = 'test';
  const scriptCmd = "node -e \"console.log('script ran')\"";
  await writeFile(configPath, JSON.stringify({ scripts: { [scriptName]: scriptCmd } }));

  const result = spawnSync('node', [resolve(cwd(), 'src/index.js'), 'run', scriptName], {
    stdio: 'pipe',
    encoding: 'utf8'
  });
  assert.equal(result.status, 0);
  assert.match(result.stdout, /script ran/);
  await rm(configPath);
});