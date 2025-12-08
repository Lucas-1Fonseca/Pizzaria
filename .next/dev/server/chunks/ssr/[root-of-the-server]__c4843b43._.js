module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/app/components/components.module.css [app-ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "botaoComprar": "components-module__nMp0fW__botaoComprar",
  "bounce": "components-module__nMp0fW__bounce",
  "card": "components-module__nMp0fW__card",
  "descricao": "components-module__nMp0fW__descricao",
  "footer": "components-module__nMp0fW__footer",
  "header": "components-module__nMp0fW__header",
  "imagemPizza": "components-module__nMp0fW__imagemPizza",
  "nomePizza": "components-module__nMp0fW__nomePizza",
  "preco": "components-module__nMp0fW__preco",
});
}),
"[project]/app/components/alertaCompra/index.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// app/pizzaria/compra/AlertaCompra.tsx
__turbopack_context__.s([
    "default",
    ()=>AlertaCompra
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$components$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/app/components/components.module.css [app-ssr] (css module)");
'use client';
;
;
function AlertaCompra({ nome, preco }) {
    function handleComprar() {
        alert(`Compra efetuada com sucesso!\n${nome} - R$ ${preco.toFixed(2).replace('.', ',')}`);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleComprar,
            className: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$components$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].botaoComprar,
            "aria-label": "Confirmar compra",
            children: "Comprar"
        }, void 0, false, {
            fileName: "[project]/app/components/alertaCompra/index.tsx",
            lineNumber: 14,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/alertaCompra/index.tsx",
        lineNumber: 13,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c4843b43._.js.map