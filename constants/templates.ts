export interface Template {
  id: string;
  name: string;
  description: string;
  thumbnail?: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
  layout: 'modern' | 'classic' | 'minimal' | 'creative';
}

export const templates: Template[] = [
  {
    id: 'modern',
    name: 'モダン',
    description: '洗練されたモダンなデザイン',
    colors: {
      primary: '#4F46E5',
      secondary: '#818CF8',
      background: '#FFFFFF',
      text: '#1F2937',
    },
    layout: 'modern',
  },
  {
    id: 'classic',
    name: 'クラシック',
    description: '伝統的で信頼感のあるデザイン',
    colors: {
      primary: '#1E40AF',
      secondary: '#3B82F6',
      background: '#F9FAFB',
      text: '#111827',
    },
    layout: 'classic',
  },
  {
    id: 'minimal',
    name: 'ミニマル',
    description: 'シンプルで洗練されたデザイン',
    colors: {
      primary: '#000000',
      secondary: '#6B7280',
      background: '#FFFFFF',
      text: '#374151',
    },
    layout: 'minimal',
  },
  {
    id: 'creative',
    name: 'クリエイティブ',
    description: '個性的で印象的なデザイン',
    colors: {
      primary: '#EC4899',
      secondary: '#F472B6',
      background: '#FDF2F8',
      text: '#831843',
    },
    layout: 'creative',
  },
];


