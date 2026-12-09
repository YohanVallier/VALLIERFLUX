import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ProjectCard } from '../../src/components/projects/ProjectCard';
import type { Project } from '../../src/types/content';

const pendingProject: Project = {
  id: 'vallier-flux',
  name: 'VALLIERFLUX',
  repositoryUrl: 'https://github.com/YohanVallier/VALLIERFLUX',
  verificationStatus: 'pending',
  summary: null,
  problem: null,
  technologies: [],
  features: [],
  technicalHighlight: null,
  evidence: [],
};

describe('ProjectCard', () => {
  it('exibe pendência e campos desconhecidos sem inventar conteúdo', () => {
    render(<ProjectCard project={pendingProject} />);
    expect(screen.getByRole('heading', { name: 'VALLIERFLUX' })).toBeInTheDocument();
    expect(screen.getByText(/Detalhes técnicos em verificação/)).toBeInTheDocument();
    expect(screen.getAllByText('Não informado nas fontes revisadas.').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Acessar GitHub: VALLIERFLUX/ })).toHaveAttribute(
      'href',
      pendingProject.repositoryUrl,
    );
  });

  it('exibe tecnologias e funcionalidades quando verificadas', () => {
    const verified: Project = {
      ...pendingProject,
      verificationStatus: 'verified',
      technologies: ['Python', 'Pandas'],
      features: ['Consolidação de dados'],
    };
    render(<ProjectCard project={verified} />);
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('Pandas')).toBeInTheDocument();
    expect(screen.getByText('Consolidação de dados')).toBeInTheDocument();
  });

  it('atualiza --mouse-x e --mouse-y no spotlight com mouse e ignora reduced-motion', () => {
    const { container } = render(<ProjectCard project={pendingProject} />);
    const card = container.querySelector('article');
    expect(card).not.toBeNull();
    if (!card) return;
    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue({
      left: 10,
      top: 20,
      right: 210,
      bottom: 220,
      width: 200,
      height: 200,
      x: 10,
      y: 20,
      toJSON: () => ({}),
    });

    const dispatchMove = (pointerType: string, clientX: number, clientY: number) => {
      const event = new MouseEvent('pointermove', { bubbles: true, clientX, clientY });
      Object.defineProperty(event, 'pointerType', { value: pointerType });
      fireEvent(card, event);
    };

    dispatchMove('touch', 50, 60);
    expect(card.style.getPropertyValue('--mouse-x')).toBe('');

    dispatchMove('mouse', 50, 60);
    expect(card.style.getPropertyValue('--mouse-x')).toBe('40px');
    expect(card.style.getPropertyValue('--mouse-y')).toBe('40px');

    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true })),
    );
    dispatchMove('mouse', 90, 90);
    expect(card.style.getPropertyValue('--mouse-x')).toBe('40px');
  });
});
