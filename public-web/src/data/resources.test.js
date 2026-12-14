// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { resources } from './resources';

describe('resources data', () => {
  it('contains the eleven approved resources with unique identifiers', () => {
    expect(resources).toHaveLength(11);
    expect(new Set(resources.map((resource) => resource.id))).toHaveProperty(
      'size',
      11,
    );
  });

  it('references existing files for every local resource', () => {
    const localResources = resources.filter(
      (resource) => resource.source === 'local',
    );

    expect(localResources).toHaveLength(7);
    localResources.forEach((resource) => {
      const filePath = join(fileURLToPath(import.meta.url), '..', '..', '..', 'public', resource.url);
      expect(existsSync(filePath), `${resource.url} should exist`).toBe(true);
    });
  });

  it('uses secure URLs for every external resource', () => {
    const externalResources = resources.filter(
      (resource) => resource.source === 'external',
    );

    expect(externalResources).toHaveLength(4);
    externalResources.forEach((resource) => {
      expect(resource.url).toMatch(/^https:\/\//);
    });
  });
});
