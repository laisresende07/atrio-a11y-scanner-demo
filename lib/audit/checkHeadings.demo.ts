/**
 * Átrio — Accessibility Audit (Demo)
 *
 * Avalia a hierarquia de títulos (headings) conforme WCAG 1.3.1
 * (Info and Relationships).
 *
 * Esta versão é demonstrativa e não executa leitura real do DOM.
 * Os resultados são mockados para fins de portfólio.
 */

export interface HeadingResultDemo {
    rule: string;
    description: string;
    passed: boolean;
    summary: {
        totalHeadings: number;
        hasOneH1: boolean;
    };
    issues: {
        message: string;
        impact: string;
        wcag: string;
    }[];
}

/**
 * Representa a lógica de validação da hierarquia de headings.
 *
 * A execução real é realizada apenas na versão interna da ferramenta.
 */
export function checkHeadingsDemo(): HeadingResultDemo {
    return {
        rule: 'WCAG 1.3.1',
        description: 'Hierarquia semântica correta de títulos (h1–h6)',
        passed: false,
        summary: {
            totalHeadings: 7,
            hasOneH1: false,
        },
        issues: [
            {
                message: 'Salto de nível detectado: h3 após h1.',
                impact:
                    'Usuários de leitores de tela perdem a compreensão da estrutura do conteúdo.',
                wcag: '1.3.1',
            },
            {
                message: 'A página contém mais de um h1.',
                impact:
                    'Dificulta a identificação do tema principal da página por tecnologias assistivas.',
                wcag: '1.3.1',
            },
        ],
    };
}