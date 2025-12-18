/**
 * Átrio — Accessibility Audit (Demo)
 *
 * Avalia a presença e visibilidade do foco em elementos interativos,
 * conforme WCAG 2.4.7 (Focus Visible).
 *
 * Esta versão é demonstrativa e não executa inspeção real de estilos
 * no DOM. Os resultados são mockados para fins de portfólio.
 */

export interface FocusVisibleResultDemo {
    rule: string;
    description: string;
    passed: boolean;
    issues: {
        element: string;
        message: string;
        impact: string;
        wcag: string;
    }[];
    checksPerformed: number;
}

/**
 * Representa a lógica de validação de foco visível aplicada
 * a elementos interativos de alto valor.
 *
 * A execução real é feita apenas na versão interna da ferramenta.
 */
export function checkFocusVisibleDemo(): FocusVisibleResultDemo {
    return {
        rule: 'WCAG 2.4.7',
        description: 'Indicador visual de foco em elementos interativos',
        passed: false,
        checksPerformed: 4,
        issues: [
            {
                element: 'button',
                message:
                    "Nenhuma mudança visual detectável em outline, border ou box-shadow ao receber foco.",
                impact: 'Usuários que navegam apenas por teclado não conseguem identificar o foco.',
                wcag: '2.4.7',
            },
            {
                element: 'a[href]',
                message: "Estilo de foco removido via 'outline: none' sem alternativa visual.",
                impact: 'Perda total de referência visual durante navegação por teclado.',
                wcag: '2.4.7',
            },
        ],
    };
}