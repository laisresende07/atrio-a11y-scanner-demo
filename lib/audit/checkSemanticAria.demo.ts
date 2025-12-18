/**
 * Átrio — Accessibility Audit (Demo)
 *
 * Avalia o uso correto de semântica ARIA e atributos de estado,
 * conforme WCAG 4.1.2 (Name, Role, Value).
 *
 * Esta versão é demonstrativa e não executa leitura real do DOM.
 * Os resultados são mockados para fins de portfólio.
 */

export interface SemanticAriaResultDemo {
    rule: string;
    description: string;
    passed: boolean;
    summary: {
        totalChecks: number;
    };
    issues: {
        element: string;
        message: string;
        impact: string;
        wcag: string;
    }[];
}

/**
 * Representa a lógica de validação da semântica ARIA aplicada
 * a elementos interativos.
 *
 * A execução real é realizada apenas na versão interna da ferramenta.
 */
export function checkSemanticAriaDemo(): SemanticAriaResultDemo {
    return {
        rule: 'WCAG 4.1.2',
        description: 'Uso correto de roles ARIA e atributos de estado',
        passed: false,
        summary: {
            totalChecks: 6,
        },
        issues: [
            {
                element: 'div[role="checkbox"]',
                message:
                    'Elemento com role="checkbox" sem o atributo obrigatório aria-checked.',
                impact:
                    'Leitores de tela não conseguem identificar o estado marcado ou desmarcado.',
                wcag: '4.1.2',
            },
            {
                element: 'button[aria-label]',
                message: 'Elemento possui aria-label vazio.',
                impact:
                    'Tecnologias assistivas não recebem um nome acessível válido.',
                wcag: '4.1.2',
            },
        ],
    };
}