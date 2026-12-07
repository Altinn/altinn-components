var a=Object.defineProperty;var s=(o,t)=>a(o,"name",{value:t,configurable:!0});import{ah as i,a7 as e,r as c,C as r}from"./iframe-ECh6I65M.js";import{GlobalSearch as h,InboxSearch as p,InboxScopesExpanded as l}from"./Searchbar.stories-BRmHHWMT.js";import{SuggestedFilters as d,SuggestedHits as m}from"./Autocomplete.stories-Qap8T0lz.js";import"./preload-helper-Cc2_yIPf.js";import"./useIsDesktop-C0ADKRyu.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-Cb-jR0gY.js";import"./AutocompleteItem-B_ShQCDY.js";import"./MenuItem-CKTrW2Xp.js";import"./CheckboxUncheckedIcon-l7DBa43o.js";import"./RadioUncheckedIcon-kDxYPAps.js";import"./ItemMedia-5BF0NOYS.js";import"./Avatar-Lpn5cNSv.js";import"./AvatarGroup-ROrb_UQN.js";import"./ItemLabel-B6_-4FO9.js";import"./Heading-lWNBrLrt.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./ItemControls-CFTXq8QA.js";import"./Badge-B8D6Ty8C.js";import"./Tooltip-BfUi6ubS.js";import"./ChevronRight-CJJwH2do.js";import"./useMenu-C6fE-NuO.js";import"./QueryLabel-DVvl5NTv.js";import"./Plus-k1MPPpWE.js";import"./MenuListItem-Bvt3xHGD.js";import"./MenuListDivider-Ds28Qy3C.js";import"./Section-CwZw6SXP.js";import"./Flex-Bi05-Rf6.js";function n(o){const t={h1:"h1",h2:"h2",p:"p",strong:"strong",...i(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Layout/Searchbar"}),`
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
