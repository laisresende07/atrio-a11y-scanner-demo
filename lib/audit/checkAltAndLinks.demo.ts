/**
 * Átrio — Accessibility Audit (Demo)
 *
 * Verifica equivalência de conteúdo em imagens, links e botões,
 * com base nas diretrizes WCAG 1.1.1 e 2.4.4.
 *
 * Esta versão é demonstrativa e não executa análise em DOM real.
 */

export interface AltLinkResultDemo {
    rule: string;
    description: string;
    passed: boolean;
    issues: {
        type: 'image' | 'link' | 'button';
        message: string;
        wcag: string;
    }[];
}

/**
 * Critérios considerados problemáticos para textos genéricos.
 */
const GENERIC_TEXTS = [
    'clique aqui',
    'saiba mais',
    'leia mais',
    'mais',
    'continue lendo',
    'ver detalhes',
    'ok',
    'enviar',
    'submit',
    'confirmar',
    'cancelar',
    'fechar',
];

/**
 * Função demonstrativa que representa a lógica de validação
 * de equivalência de conteúdo para elementos interativos.
 *
 * Os dados retornados são fictícios e servem apenas para
 * ilustrar o formato do resultado da auditoria.
 */
export function checkAltAndLinksDemo(): AltLinkResultDemo {
    return {
        rule: 'WCAG 1.1.1 / 2.4.4',
        description: 'Equivalência de conteúdo em imagens, links e botões',
        passed: false,
        issues: [
            {
                type: 'image',
                message: "Imagem sem atributo 'alt' definido",
                wcag: '1.1.1',
            },
            {
                type: 'link',
                message: 'Link com texto genérico ("clique aqui")',
                wcag: '2.4.4',
            },
            {
                type: 'button',
                message: 'Botão sem texto visível ou aria-label',
                wcag: '2.4.6',
            },
        ],
    };
}