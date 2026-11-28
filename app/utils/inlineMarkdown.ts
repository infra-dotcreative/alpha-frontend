function escapeHtml(text: string) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
}

/**
 * Markdown inline simples:
 *   *texto* -> <strong>texto</strong>
 *   _texto_ -> <em>texto</em>
 * O HTML original é sempre escapado antes.
 */
export function renderInline(text: string) {
    return escapeHtml(text)
        // negrito: *texto* (sem espaço logo após/antes dos asteriscos)
        .replace(/\*([^\s*](?:[^*]*[^\s*])?)\*/g, '<strong>$1</strong>')
        // itálico: _texto_ (não pega snake_case, como nome_do_cliente)
        .replace(
            /(^|[^\p{L}\p{N}_])_([^\s_](?:[^_]*[^\s_])?)_(?![\p{L}\p{N}_])/gu,
            '$1<em>$2</em>',
        )
}