import { NAV, SOURCES_CHAPTER, type Chapter } from '../data/content';

const ALL_CHAPTERS: Chapter[] = [...NAV, SOURCES_CHAPTER];

export function chapterByPath(pathname: string): Chapter {
  return ALL_CHAPTERS.find((chapter) => chapter.path === pathname) ?? NAV[0];
}

export function isKnownPath(pathname: string): boolean {
  return ALL_CHAPTERS.some((chapter) => chapter.path === pathname);
}

export function nextChapter(pathname: string): Chapter {
  const index = ALL_CHAPTERS.findIndex((chapter) => chapter.path === pathname);
  if (index === -1) return ALL_CHAPTERS[0];
  return ALL_CHAPTERS[(index + 1) % ALL_CHAPTERS.length];
}

export function chapterIndex(pathname: string): number {
  return ALL_CHAPTERS.findIndex((chapter) => chapter.path === pathname);
}
