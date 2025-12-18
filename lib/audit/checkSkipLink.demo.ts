/**
 * Átrio — Accessibility Audit (Demo)
 *
 * Avalia a presença e funcionalidade do link "Pular para o Conteúdo"
 * (Skip Link), conforme WCAG 2.4.1 (Bypass Blocks).
 *
 * Esta versão é demonstrativa e não executa simulação real de teclado
 * nem leitura de foco no DOM. Os resultados são mockados.
 */

export interface SkipLinkResultDemo {
    rule: string;
    description: string;
    passed: boolean;
    summary: {
      found: boolean;
      functional: boolean;
    };
    issues: {
      message: string;
      impact: string;
      wcag: string;
    }[];
  }
  
  /**
   * Representa a lógica de validação de skip links em páginas web.
   *
   * A execução real, com simulação de TAB/ENTER e leitura de foco,
   * é realizada apenas na versão interna da ferramenta.
   */
  export function checkSkipLinkDemo(): SkipLinkResultDemo {
    return {
      rule: 'WCAG 2.4.1',
      description: 'Presença e funcionalidade do link "Pular para o Conteúdo"',
      passed: false,
      summary: {
        found: true,
        functional: false,
      },
      issues: [
        {
          message:
            'Link "Pular para o Conteúdo" encontrado, mas o foco não foi movido para a área principal após ativação.',
          impact:
            'Usuários de teclado precisam navegar por todos os blocos repetitivos antes de acessar o conteúdo principal.',
          wcag: '2.4.1',
        },
      ],
    };
  }