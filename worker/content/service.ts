import { normalizeContentPath, isGalleryPostList, type ContentValue } from '../../shared/content';
import type { ContentRepository } from '../ports';

export async function setContentOverride(repository: ContentRepository, inputPath: string, value: ContentValue) {
  const pathValue = normalizeContentPath(inputPath);
  if (pathValue.endsWith('.category') && value !== 'android' && value !== 'web' && value !== 'abfa') {
    throw new Error('دستهٔ پست باید android، web یا abfa باشد.');
  }
  if (pathValue === 'gallery.posts' && !isGalleryPostList(value)) {
    throw new Error('هر پست باید id یکتا، دستهٔ معتبر و فیلدهای متنی کامل داشته باشد.');
  }
  const json = JSON.stringify(value);
  if (json.length > 24_000) throw new Error('محتوا بیش از حد بزرگ است.');
  await repository.put(pathValue, value);
}

export async function getContentOverride(repository: ContentRepository, inputPath: string) {
  const pathValue = normalizeContentPath(inputPath);
  return repository.get(pathValue);
}

export async function getArrayOverride(repository: ContentRepository, pathValue: string): Promise<ContentValue[]> {
  const result = await getContentOverride(repository, pathValue);
  return result.found && Array.isArray(result.value) ? result.value : [];
}

export async function resetContentOverride(repository: ContentRepository, inputPath: string) {
  const pathValue = normalizeContentPath(inputPath);
  const overrides = await repository.readAll();
  const paths = Object.keys(overrides).filter(
    (key) => key === pathValue || key.startsWith(`${pathValue}.`) || key.startsWith(`${pathValue}[`),
  );
  await repository.deletePaths(paths);
  return paths.length;
}

