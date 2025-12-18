/**
 * Átrio — Accessibility Audit (Demo)
 *
 * Avalia a presença de feedback visual em estados de interação
 * (hover), conforme princípios de perceptibilidade e usabilidade
 * das WCAG.
 *
 * Esta versão é demonstrativa e não executa inspeção real de estilos
 * no DOM. Os resultados são mockados para fins de portfólio.
 */

export interface HoverStyleResultDemo {
    rule: string;
    description: string;
    passed: boolean;
    checksPerformed: number;
    issues: {
        element: string;
        message: string;
        impact: string;
        wcag: string;
    }[];
}

/**
 * Representa a lógica de validação de feedback visual em estados
 * de hover para elementos interativos.
 *
 * A execução real é realizada apenas na versão interna da ferramenta.
 */
export function checkHoverStylesDemo(): HoverStyleResultDemo {
    return {
        rule: 'WCAG 1.4.1 / 1.4.3',
        description: 'Feedback visual perceptível em estados de hover',
        passed: false,
        checksPerformed: 3,
        issues: [
            {
                element: 'a[href]',
                message:
                    'Nenhuma mudança visual detectável em cor, decoração de texto ou sombra no estado de hover.',
                impact:
                    'Usuários têm dificuldade em identificar elementos interativos e seus estados.',
                wcag: '1.4.1',
            },
            {
                element: 'button',
                message:
                    'Feedback visual insuficiente ao passar o mouse, sem contraste perceptível.',
                impact:
                    'Reduz a previsibilidade da interface e a percepção de interatividade.',
                wcag: '1.4.3',
            },
        ],
    };
}