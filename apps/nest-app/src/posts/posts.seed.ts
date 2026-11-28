import type { SeedPost } from './posts.types.js';

const hour = 60 * 60 * 1000;

export const seedPosts: SeedPost[] = [
  {
    id: 'b1f9d97a-38fa-4f86-9381-9dfb165a1111',
    title: 'Como desenhar uma tela de login acessível',
    content:
      'Compartilho alguns aprendizados sobre contraste, hierarquia visual e formulários acessíveis em React.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=80',
    tags: ['Front-end', 'React', 'Acessibilidade'],
    authorId: 'da0a70e1-427f-49dd-a9d2-410a91d14001',
    authorName: 'Júlio Mendes',
    createdAt: new Date(Date.now() - hour),
  },
  {
    id: 'b1f9d97a-38fa-4f86-9381-9dfb165a1112',
    title: 'Pequenos componentes, interfaces melhores',
    content:
      'Organizar elementos com Atomic Design pode tornar as telas mais consistentes e fáceis de evoluir.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=80',
    tags: ['Front-end', 'Design System', 'React'],
    authorId: 'da0a70e1-427f-49dd-a9d2-410a91d14002',
    authorName: 'Marina Costa',
    createdAt: new Date(Date.now() - 2 * hour),
  },
  {
    id: 'b1f9d97a-38fa-4f86-9381-9dfb165a1113',
    title: 'Meu primeiro componente com Tailwind',
    content:
      'Uma experiência prática para criar layouts responsivos usando classes utilitárias e tokens visuais.',
    thumbnailUrl: null,
    tags: ['CSS', 'Tailwind', 'Front-end'],
    authorId: 'da0a70e1-427f-49dd-a9d2-410a91d14003',
    authorName: 'Rafael Lima',
    createdAt: new Date(Date.now() - 3 * hour),
  },
  {
    id: 'b1f9d97a-38fa-4f86-9381-9dfb165a1114',
    title: 'Design de ícones para produtos digitais',
    content:
      'Como manter uma família de ícones legível em diferentes tamanhos e estados de interação.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=1000&q=80',
    tags: ['Design', 'UI', 'Acessibilidade'],
    authorId: 'da0a70e1-427f-49dd-a9d2-410a91d14004',
    authorName: 'Bia Oliveira',
    createdAt: new Date(Date.now() - 4 * hour),
  },
  {
    id: 'b1f9d97a-38fa-4f86-9381-9dfb165a1115',
    title: 'Aprendizados com uma busca full-text',
    content:
      'A busca do feed percorre título, conteúdo e tags no serviço em memória do backend.',
    thumbnailUrl: null,
    tags: ['Back-end', 'Busca', 'NestJS'],
    authorId: 'da0a70e1-427f-49dd-a9d2-410a91d14005',
    authorName: 'Caio Santos',
    createdAt: new Date(Date.now() - 5 * hour),
  },
  {
    id: 'b1f9d97a-38fa-4f86-9381-9dfb165a1116',
    title: 'Prototipando uma experiência mobile',
    content:
      'Rascunhos rápidos ajudam a conversar sobre navegação e conteúdo antes de começar a implementação.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80',
    tags: ['Mobile', 'UI', 'Prototipação'],
    authorId: 'da0a70e1-427f-49dd-a9d2-410a91d14006',
    authorName: 'Nina Rocha',
    createdAt: new Date(Date.now() - 6 * hour),
  },
];
