import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Everything personal lives here, so changing an email or link is a one-line edit.
export const SITE = {
  name: 'Luke Walsh',
  title: 'Luke Walsh — Software developer',
  description:
    'Computing Science and Business Administration student at Thompson Rivers University. Open to co-op and internship roles from Summer 2027.',
  email: 'luke@walshcodes.com',
  github: 'https://github.com/WalshCodes',
  linkedin: 'https://www.linkedin.com/in/luke-walsh-701b36310/',
  // Drop the PDF at public/Luke-Walsh-Resume.pdf. Until it exists, every résumé
  // button hides itself so the site never shows a broken link.
  resume: '/Luke-Walsh-Resume.pdf',
};

export const HAS_RESUME = existsSync(join(process.cwd(), 'public', 'Luke-Walsh-Resume.pdf'));
