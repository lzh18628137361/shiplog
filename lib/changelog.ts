import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import fs from 'fs';
import path from 'path';

export interface Changelog {
  slug: string;
  version: string;
  title: string;
  date: string;
  content: string;
  excerpt: string;
}

const changelogDirectory = path.join(process.cwd(), 'content/changelog');

export function getAllChangelogs(): Changelog[] {
  if (!fs.existsSync(changelogDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(changelogDirectory);
  const allChangelogs = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(changelogDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      const processedContent = remark().use(html).processSync(content);
      const contentHtml = processedContent.toString();

      return {
        slug,
        version: data.version || slug,
        title: data.title || 'Untitled',
        date: data.date || new Date().toISOString(),
        content: contentHtml,
        excerpt: content.slice(0, 200).replace(/[#*_]/g, '') + '...',
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return allChangelogs;
}

export function getChangelogBySlug(slug: string): Changelog | null {
  try {
    const fullPath = path.join(changelogDirectory, `${slug}.md`);
    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    const processedContent = remark().use(html).processSync(content);
    const contentHtml = processedContent.toString();

    return {
      slug,
      version: data.version || slug,
      title: data.title || 'Untitled',
      date: data.date || new Date().toISOString(),
      content: contentHtml,
      excerpt: content.slice(0, 200).replace(/[#*_]/g, '') + '...',
    };
  } catch {
    return null;
  }
}
