export interface HeadingResult {
    passed: boolean;
    hasOneH1: boolean;
    errors: string[];
    totalHeadings: number;
}

export interface KeyboardResult {
    isFocusTrapped: boolean;
    lastFocusElement: string;
    status: string;
    message: string;
}

export interface SemanticResult {
    passed: boolean;
    errors: string[];
    totalAriaChecks: number;
}

export interface SkipLinkResult {
    found: boolean;
    functional: boolean;
    status: string;
    details: string;
}

export interface FocusVisibleResult {
    passed: boolean;
    status: string;
    errors: string[];
    checksPerformed: number;
}

export interface HoverStyleResult {
    passed: boolean;
    status: string;
    errors: string[];
    checksPerformed: number;
}

export interface AltLinkResult {
    passed: boolean;
    imageErrors: string[];
    linkErrors: string[];
    buttonErrors: string[];
    totalImages: number;
    totalLinks: number;
    totalButtons: number;
}

export interface AuditResult {
    customMessage: string;
    report: {
        ScoreLighthouse: number;
        TesteTitulos: {
            Status: string;
            Detalhes: string[];
            Total: number;
        };
        TesteTeclado: {
            Status: string;
            FocusTrapped: boolean;
        };
        TesteSemantica: {
            Status: string;
            Detalhes: string[];
            Total: number;
        };
        TesteSkipLink: {
            Status: string;
            Detalhes: string;
            Encontrado: boolean;
            Funcional: boolean;
        };
        TesteFocusVisible: {
            Status: string;
            Detalhes: string[];
            Passou: boolean;
        };
        TesteHover: {
            Status: string;
            Detalhes: string[];
            Passou: boolean;
        };
        TesteAltLinks: { 
            Status: string;
            ImageDetalhes: string[];
            LinkDetalhes: string[];
            ButtonDetalhes: string[]; 
            Passou: boolean;
        }
    };
    auditResults: any;
}