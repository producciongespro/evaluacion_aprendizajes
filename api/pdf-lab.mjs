import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { setTimeout } from 'node:timers/promises';

const exec = promisify(execFile);
const download = '/api/prototype/pdf-lab/documento-ficticio.pdf';

export function samplePdf(version) {
  if (version !== 1 && version !== 2) throw new Error('Versión de muestra inválida.');
  const body = 'BT /F1 22 Tf 38 110 Td (Documento ficticio - version ' + version + ') Tj ET';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 360 200] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Length ' + body.length + ' >>\nstream\n' + body + '\nendstream',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = objects.map((object, i) => {
    const offset = pdf.length;
    pdf += (i + 1) + ' 0 obj\n' + object + '\nendobj\n';
    return offset;
  });
  const start = pdf.length;
  pdf += 'xref\n0 6\n0000000000 65535 f \n' + offsets.map(x => String(x).padStart(10, '0') + ' 00000 n \n').join('');
  pdf += 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + start + '\n%%EOF\n';
  return Buffer.from(pdf, 'ascii');
}

export async function openPdfLab(container) {
  if (!/^evaluacion-pdf-demo-[a-z0-9-]+-db-1$/.test(container)) throw new Error('Solo se admite el contenedor aislado de Evaluación.');
  const sql = async (query) => {
    const { stdout } = await exec('docker', ['exec', container, 'sh', '-c',
      'MYSQL_PWD="$MYSQL_PASSWORD" mysql --protocol=tcp --host=127.0.0.1 --user="$MYSQL_USER" --database="$MYSQL_DATABASE" --batch --raw --skip-column-names --execute="$1"',
      'evaluacion-pdf-demo', query], { windowsHide: true, timeout: 5000, maxBuffer: 128 * 1024 });
    return stdout.trim();
  };
  let ready = false;
  for (let i = 0; i < 45 && !ready; i++) {
    try { ready = (await sql('SELECT 1')) === '1'; }
    catch { await setTimeout(700); }
  }
  if (!ready) throw new Error('MySQL de prueba no está disponible.');
  const v1 = samplePdf(1).toString('hex');
  const v2 = samplePdf(2).toString('hex');
  await sql(`
    CREATE TABLE IF NOT EXISTS lab_pdf_versions (
      version_no INT PRIMARY KEY, file_bytes BLOB NOT NULL
    );
    CREATE TABLE IF NOT EXISTS lab_pdf_published (
      resource_id INT PRIMARY KEY, version_no INT NOT NULL,
      FOREIGN KEY (version_no) REFERENCES lab_pdf_versions(version_no)
    );
    INSERT IGNORE INTO lab_pdf_versions VALUES (1, UNHEX('${v1}'));
    INSERT IGNORE INTO lab_pdf_published VALUES (1, 1);
  `);
  return {
    async status() {
      const [current, hasV2] = (await sql('SELECT version_no, EXISTS(SELECT 1 FROM lab_pdf_versions WHERE version_no=2) FROM lab_pdf_published WHERE resource_id=1')).split('\t').map(Number);
      return { current, draft: current === 1 && hasV2 === 1, versions: hasV2 ? [1, 2] : [1], download };
    },
    async stage() {
      await sql(`INSERT IGNORE INTO lab_pdf_versions VALUES (2, UNHEX('${v2}'))`);
      return this.status();
    },
    async publish() {
      const count = await sql('UPDATE lab_pdf_published p JOIN lab_pdf_versions v ON v.version_no=2 SET p.version_no=v.version_no WHERE p.resource_id=1 AND p.version_no=1; SELECT ROW_COUNT()');
      return Number(count) === 1;
    },
    async pdf() {
      const hex = await sql('SELECT HEX(v.file_bytes) FROM lab_pdf_published p JOIN lab_pdf_versions v ON p.version_no=v.version_no WHERE p.resource_id=1');
      return Buffer.from(hex, 'hex');
    },
    download,
  };
}
