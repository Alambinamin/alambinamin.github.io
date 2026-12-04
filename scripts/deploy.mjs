import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const repoUrl = 'https://github.com/Alambinamin/alambinamin.github.io.git';
const distDir = resolve('dist');

function findBin(name, fallbackWinPath) {
  if (process.platform === 'win32' && fallbackWinPath && existsSync(fallbackWinPath)) {
    return fallbackWinPath;
  }
  return name;
}

const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const minGitDir = process.env.LOCALAPPDATA
  ? join(process.env.LOCALAPPDATA, 'Programs', 'MinGit', 'cmd')
  : '';
const gitBin = findBin('git', minGitDir ? join(minGitDir, 'git.exe') : '');
const ghBin = findBin('gh', minGitDir ? join(minGitDir, 'gh.exe') : '');

console.log('Building production bundle...');
execFileSync(npmBin, ['run', 'build'], { stdio: 'inherit', shell: process.platform === 'win32' });

const workDir = mkdtempSync(join(tmpdir(), 'gh-pages-'));
try {
  cpSync(distDir, workDir, { recursive: true });
  const runGit = (args) => execFileSync(gitBin, args, { cwd: workDir, stdio: 'inherit' });

  runGit(['init', '-b', 'gh-pages']);
  runGit(['config', 'user.name', 'Md. Nurul Alam']);
  runGit(['config', 'user.email', '54368069+Alambinamin@users.noreply.github.com']);
  runGit(['add', '-A']);
  runGit(['commit', '-m', 'Deploy production portfolio bundle']);
  runGit(['remote', 'add', 'origin', repoUrl]);
  runGit(['push', 'origin', 'gh-pages', '--force']);

  try {
    execFileSync(ghBin, ['api', '-X', 'POST', 'repos/Alambinamin/alambinamin.github.io/pages/builds'], {
      stdio: 'inherit',
    });
  } catch {
    // Optional if gh CLI is not authenticated
  }
  console.log('Published dist/ to gh-pages successfully.');
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
