/**
 * BrightPath Meshy AI Integration Bridge (Server/CLI Side Only)
 *
 * Generates Text-to-3D educational GLB assets using Meshy AI REST API v2
 * ONLY when MESHY_API_KEY is explicitly configured in the environment.
 * Secrets are NEVER placed in frontend React code.
 *
 * Usage (once MESHY_API_KEY is set after approval):
 *   MESHY_API_KEY=msy_... node scripts/meshy_generate.mjs "3D laboratory glass beaker with measuring lines" public/models/equipment/beaker_meshy.glb
 */
import fs from 'node:fs';
import path from 'node:path';

const API_BASE = 'https://api.meshy.ai/openapi/v2/text-to-3d';

async function main() {
  const apiKey = process.env.MESHY_API_KEY;
  if (!apiKey) {
    console.log(
      [
        'MESHY_API_KEY is not set.',
        'Meshy AI is a paid credit-based external service (https://www.meshy.ai).',
        'Requirements before enabling:',
        '  1. Create a Meshy AI account and generate an API key.',
        '  2. Note paid generation credits apply per Text-to-3D preview/refine task.',
        '  3. Never store MESHY_API_KEY inside frontend React files.',
        'Fallback active: Use procedural React Three Fiber 3D models or browser-based AI web tools and optimize with `npm run models:optimize <file.glb>`.',
      ].join('\n')
    );
    process.exit(0);
  }

  const prompt = process.argv[2] || 'Clean educational 3D glass laboratory conical flask';
  const outPath = path.resolve(process.argv[3] || 'public/models/equipment/meshy_asset.glb');

  const createRes = await fetch(API_BASE, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      mode: 'preview',
      prompt,
      art_style: 'realistic',
      topology: 'triangle',
      target_polycount: 15000,
    }),
  });

  if (!createRes.ok) {
    throw new Error(`Meshy API error (${createRes.status}): ${await createRes.text()}`);
  }

  const { result: taskId } = await createRes.json();
  console.log(`Meshy preview task started: ${taskId}`);

  // Poll until SUCCEEDED or FAILED
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 4000));
    const statusRes = await fetch(`${API_BASE}/${taskId}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    const statusData = await statusRes.json();
    if (statusData.status === 'SUCCEEDED' && statusData.model_urls?.glb) {
      const glbRes = await fetch(statusData.model_urls.glb);
      const buf = Buffer.from(await glbRes.arrayBuffer());
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, buf);
      console.log(`Downloaded Meshy GLB -> ${outPath} (${buf.length} bytes)`);
      return;
    }
    if (statusData.status === 'FAILED') {
      throw new Error(`Meshy task failed: ${statusData.task_error?.message || 'Unknown error'}`);
    }
  }
  throw new Error('Meshy generation timed out.');
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
