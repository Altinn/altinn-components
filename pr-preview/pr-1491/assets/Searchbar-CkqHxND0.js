var a=Object.defineProperty;var s=(o,t)=>a(o,"name",{value:t,configurable:!0});import{ah as i,a7 as e,r as c,C as r}from"./iframe-C66-Y8Qg.js";import{GlobalSearch as h,InboxSearch as p,InboxScopesExpanded as l}from"./Searchbar.stories-DCekBkxz.js";import{SuggestedFilters as d,SuggestedHits as m}from"./Autocomplete.stories-Fx33AOMe.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-DlFlwnlx.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CWRulK8y.js";import"./AutocompleteItem-C1Mz59e1.js";import"./MenuItem-Bdt-GhdB.js";import"./CheckboxUncheckedIcon-CwvV0JGG.js";import"./RadioUncheckedIcon-G_itYChx.js";import"./ItemMedia-DT_lYFGx.js";import"./Avatar-BqbvlXcW.js";import"./AvatarGroup-CZANyuUw.js";import"./ItemLabel-Cj1-Ixfo.js";import"./Heading-CyI0sZPN.js";import"./useHighlightedText-BeWjtLO_.js";import"./ItemControls-B5N4adFd.js";import"./Badge-CuQqBuVW.js";import"./Tooltip-DXxx8lTP.js";import"./ChevronRight-BBpk_NGO.js";import"./useMenu-2AeoDgYq.js";import"./QueryLabel-B1KUMl6_.js";import"./Plus-BYDV72kR.js";import"./MenuListItem-DT5RhXlh.js";import"./MenuListDivider-DLtj0r7I.js";import"./Section-DQtnOhol.js";import"./Flex-BV_SHGZz.js";function n(o){const t={h1:"h1",h2:"h2",p:"p",strong:"strong",...i(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Layout/Searchbar"}),`
`,e.jsx(t.h1,{id:"the-searchbar",children:"The searchbar"}),`
`,e.jsx(t.p,{children:"The layout includes a prominent search that should handle search behavior across products."}),`
`,e.jsx(t.p,{children:"Until we are able to provide a global search across all products, the search will start out as a local search in context of each product."}),`
`,e.jsx(t.h2,{id:"search-context-and-scopes",children:"Search context and scopes"}),`
`,e.jsx(t.p,{children:"The placeholder text of the search should reflect the context of the product. Before login the placeholder should reflect what content is searchable:"}),`
`,e.jsx(r,{of:h}),`
`,e.jsx(t.p,{children:"In other contexts, like the Inbox, the placeholder should indicate that search will operate within that context."}),`
`,e.jsx(r,{of:p}),`
`,e.jsx(t.p,{children:"To enable users to search across products, we can use scopes to provide an option to trigger the same query in a different context."}),`
`,e.jsx(r,{of:l}),`
`,e.jsx(t.h2,{id:"using-suggestions",children:"Using suggestions"}),`
`,e.jsx(t.p,{children:"Based on the query, the autocomplete can be used to suggest relevant searches, for example applying a filter for sender if the query matches a sender's name."}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Note"}),": Indicating number of hits is a nice feature, but not required in first version; this requires a backend that explicitly can provide this information and/or requires searches in parallel."]}),`
`,e.jsx(r,{of:d}),`
`,e.jsx(t.p,{children:"Autocomplete can also be used to suggest top hits:"}),`
`,e.jsx(r,{of:m})]})}s(n,"_createMdxContent");function z(o={}){const{wrapper:t}={...i(),...o.components};return t?e.jsx(t,{...o,children:e.jsx(n,{...o})}):n(o)}s(z,"MDXContent");export{z as default};
