"""Create an allowlisted, reproducible-content handover ZIP; no Git/browser data/secrets."""
from pathlib import Path
import hashlib
import re
import subprocess
import zipfile

app = Path(__file__).resolve().parents[1]
repo = app.parent
output = app / 'artifacts'
output.mkdir(exist_ok=True)
files = []
for name in ['index.html', 'presentation.html', 'app.js', 'hr.js', 'attachments.js',
             'milestones.js', 'style.css', 'hr.css', 'branding.css', 'attachments.css',
             'milestones.css', 'README.md', 'NOTICE.md', 'package.json', 'package-lock.json',
             '.editorconfig', '.prettierrc.json', '.prettierignore', '.gitignore']:
    files.append(app / name)
for folder, suffixes in [('docs', {'.md'}), ('scripts', {'.mjs', '.py'}),
                         ('tests', {'.cjs'}), ('assets', {'.png', '.svg', '.gif', '.md'})]:
    files.extend(p for p in (app / folder).rglob('*') if p.is_file() and p.suffix in suffixes)
# Preserve the existing ../picture paths without distributing unrelated parent-site files.
photos = set(re.findall(r"photo:\s*['\"]\.\./picture/([^'\"]+)", (app / 'app.js').read_text()))
files.extend(repo / 'picture' / name for name in sorted(photos))
try:
    revision = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=repo, text=True).strip()
    dirty = bool(subprocess.check_output(['git', 'status', '--porcelain', '--', 'connect'], cwd=repo, text=True).strip())
except (FileNotFoundError, subprocess.CalledProcessError):
    revision, dirty = 'not available (export without Git)', None
archive = output / 'KEL-Midwest-Connect-IT-Handover.zip'
prefix = 'KEL-Midwest-Connect-IT-Handover/'
manifest = []
with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as bundle:
    for file in sorted(set(files)):
        content = file.read_bytes()
        name = file.relative_to(repo).as_posix()
        bundle.writestr(prefix + name, content)
        manifest.append(hashlib.sha256(content).hexdigest() + '  ' + name)
    metadata = f'Source repository: Bodia0210/Kehoe-Team\nGit HEAD: {revision}\nUncommitted connect changes: {dirty}\nStatus: IT evaluation prototype; NOT production-ready.\n'
    bundle.writestr(prefix + 'SOURCE-REVISION.txt', metadata)
    manifest.append(hashlib.sha256(metadata.encode()).hexdigest() + '  SOURCE-REVISION.txt')
    bundle.writestr(prefix + 'SHA256SUMS.txt', '\n'.join(manifest) + '\n')
digest = hashlib.sha256(archive.read_bytes()).hexdigest()
archive.with_suffix('.zip.sha256').write_text(digest + '  ' + archive.name + '\n')
print(archive)
print(f'{len(set(files))} source/assets/docs files; SHA-256 {digest}')
