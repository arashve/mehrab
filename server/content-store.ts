import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dataDirectory = path.resolve(process.env.CONTENT_DATA_DIR ?? 'data');
const contentFile = path.join(dataDirectory, 'site-content-overrides.json');
export const uploadsDirectory = path.join(dataDirectory, 'uploads');
const protectedFields = new Set(['id', 'action', 'sectionId', 'targetSection', 'tone', 'itemCount']);

export type ContentValue = string | number | boolean | null | ContentValue[] | { [key: string]: ContentValue };

function isGalleryPostList(value: ContentValue): boolean {
  if (!Array.isArray(value)) return false;
  const ids = new Set<string>();
  return value.every((post) => {
    if (!post || Array.isArray(post) || typeof post !== 'object') return false;
    const fields = post as Record<string, ContentValue>;
    const valid =
      typeof fields.id === 'string' &&
      fields.id.length > 0 &&
      !ids.has(fields.id) &&
      (fields.category === 'android' || fields.category === 'web' || fields.category === 'abfa') &&
      ['categoryLabel', 'title', 'summary', 'image', 'imageAlt', 'readTime', 'author'].every(
        (key) => typeof fields[key] === 'string',
      );
    if (valid) ids.add(fields.id as string);
    return valid;
  });
}

function normalizeContentPath(input: string): string {
  const pathValue = input.trim();
  if (!/^[a-zA-Z][a-zA-Z0-9]*(?:\.(?:[a-zA-Z][a-zA-Z0-9]*|\[[a-zA-Z0-9_-]+\]))*$/.test(pathValue)) {
    throw new Error('ساختار مسیر معتبر نیست. نمونه: gallery.posts[feat-web-portal-v4].title');
  }
  const segments = pathValue.match(/[^.[\]]+|\[([^\]]+)\]/g)?.map((segment) =>
    segment.startsWith('[') ? segment.slice(1, -1) : segment,
  );

  if (
    !segments ||
    segments.length < 2 ||
    !['home', 'about', 'gallery', 'shell'].includes(segments[0]) ||
    segments.some((segment) => protectedFields.has(segment)) ||
    segments.some((segment) => !segment || ['__proto__', 'prototype', 'constructor'].includes(segment))
  ) {
    throw new Error('مسیر محتوا معتبر نیست. نمونه: gallery.posts[feat-web-portal-v4].title');
  }

  return pathValue;
}

async function ensureDataDirectory() {
  await mkdir(dataDirectory, { recursive: true });
}

export async function readContentOverrides(): Promise<Record<string, ContentValue>> {
  try {
    const raw = await readFile(contentFile, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('فایل محتوای سایت ساختار معتبری ندارد.');
    }
    return parsed as Record<string, ContentValue>;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return {};
    throw error;
  }
}

async function writeContentOverrides(overrides: Record<string, ContentValue>) {
  await ensureDataDirectory();
  const temporaryFile = `${contentFile}.${randomUUID()}.tmp`;
  await writeFile(temporaryFile, `${JSON.stringify(overrides, null, 2)}\n`, 'utf8');
  await rename(temporaryFile, contentFile);
}

export async function setContentOverride(pathValue: string, value: ContentValue) {
  const normalizedPath = normalizeContentPath(pathValue);
  if (
    normalizedPath.endsWith('.category') &&
    value !== 'android' && value !== 'web' && value !== 'abfa'
  ) {
    throw new Error('دستهٔ پست باید android، web یا abfa باشد.');
  }
  if (normalizedPath === 'gallery.posts' && !isGalleryPostList(value)) {
    throw new Error('هر پست باید id یکتا، دستهٔ معتبر و فیلدهای متنی کامل داشته باشد.');
  }
  if (JSON.stringify(value).length > 24_000) {
    throw new Error('محتوا بیش از حد بزرگ است.');
  }
  const overrides = await readContentOverrides();
  overrides[normalizedPath] = value;
  await writeContentOverrides(overrides);
}

export async function getContentOverride(pathValue: string) {
  const normalizedPath = normalizeContentPath(pathValue);
  const overrides = await readContentOverrides();
  return Object.prototype.hasOwnProperty.call(overrides, normalizedPath)
    ? { found: true as const, value: overrides[normalizedPath] }
    : { found: false as const };
}

export async function resetContentOverride(pathValue: string) {
  const normalizedPath = normalizeContentPath(pathValue);
  const overrides = await readContentOverrides();
  const matchingPaths = Object.keys(overrides).filter(
    (key) => key === normalizedPath || key.startsWith(`${normalizedPath}.`) || key.startsWith(`${normalizedPath}[`),
  );
  for (const key of matchingPaths) delete overrides[key];
  if (matchingPaths.length > 0) await writeContentOverrides(overrides);
  return matchingPaths.length;
}

export async function saveUploadedImage(fileName: string, content: Uint8Array) {
  await mkdir(uploadsDirectory, { recursive: true });
  await writeFile(path.join(uploadsDirectory, fileName), content, { flag: 'wx' });
}

export function normalizeEditablePath(input: string) {
  return normalizeContentPath(input);
}
