/**
 * Átrio — Accessibility Audit (Demo)
 *
 * Avalia a navegabilidade por teclado e a presença de focus traps,
 * conforme WCAG 2.1.1 (Keyboard Accessible).
 *
 * Esta versão é demonstrativa e não executa simulação real de teclado
 * nem leitura de foco no DOM. Os resultados são mockados.
 */

export interface KeyboardResultDemo {
    rule: string;
    description: string;
    passed: boolean;
    summary: {
        isFocusTrapped: boolean;
        simulatedTabs: number;
    };
    issues: {
        message: string;
        impact: string;
        wcag: string;
    }[];
}

/**
 * Representa a lógica de validação da navegação por teclado.
 *
 * A execução real, com simulação de TAB e leitura de document.activeElement,
 * é realizada apenas na versão interna da ferramenta.
 */
export function checkKeyboardDemo(): KeyboardResultDemo {
    return {
        rule: 'WCAG 2.1.1',
        description: 'Navegabilidade completa por teclado e ausência de focus traps',
        passed: false,
        summary: {
            isFocusTrapped: true,
            simulatedTabs: 25,
        },
        issues: [
            {
                message:
                    'O foco ficou preso em um elemento interativo após múltiplos pressionamentos de TAB.',
                impact:
                    'Usuários que dependem exclusivamente do teclado não conseguem navegar pela interface.',
                wcag: '2.1.1',
            },
        ],
    };
}