import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,Vt as i,on as a,qt as o}from"./iframe-DOKdghws.js";import{i as s,n as c,r as l}from"./Autocomplete.stories-C-hxWVGd.js";import{a as u,n as d,r as f,t as p}from"./Searchbar.stories-L87oIE64.js";function m(e){let t={h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...o(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(r,{title:`Layout/Searchbar`}),`
`,(0,g.jsx)(t.h1,{id:`the-searchbar`,children:`The searchbar`}),`
`,(0,g.jsx)(t.p,{children:`The layout includes a prominent search that should handle search behavior across products.`}),`
`,(0,g.jsx)(t.p,{children:`Until we are able to provide a global search across all products, the search will start out as a local search in context of each product.`}),`
`,(0,g.jsx)(t.h2,{id:`search-context-and-scopes`,children:`Search context and scopes`}),`
`,(0,g.jsx)(t.p,{children:`The placeholder text of the search should reflect the context of the product. Before login the placeholder should reflect what content is searchable:`}),`
`,(0,g.jsx)(i,{of:p}),`
`,(0,g.jsx)(t.p,{children:`In other contexts, like the Inbox, the placeholder should indicate that search will operate within that context.`}),`
`,(0,g.jsx)(i,{of:f}),`
`,(0,g.jsx)(t.p,{children:`To enable users to search across products, we can use scopes to provide an option to trigger the same query in a different context.`}),`
`,(0,g.jsx)(i,{of:d}),`
`,(0,g.jsx)(t.h2,{id:`using-suggestions`,children:`Using suggestions`}),`
`,(0,g.jsx)(t.p,{children:`Based on the query, the autocomplete can be used to suggest relevant searches, for example applying a filter for sender if the query matches a sender's name.`}),`
`,(0,g.jsxs)(t.p,{children:[(0,g.jsx)(t.strong,{children:`Note`}),`: Indicating number of hits is a nice feature, but not required in first version; this requires a backend that explicitly can provide this information and/or requires searches in parallel.`]}),`
`,(0,g.jsx)(i,{of:c}),`
`,(0,g.jsx)(t.p,{children:`Autocomplete can also be used to suggest top hits:`}),`
`,(0,g.jsx)(i,{of:l})]})}function h(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=a(),n(),t(),u(),s()})))()}_();export{h as default};