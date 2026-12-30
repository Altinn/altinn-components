import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,on as i,qt as a}from"./iframe-DOKdghws.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Page`}),`
`,(0,c.jsx)(t.h1,{id:`building-pages`,children:`Building pages`}),`
`,(0,c.jsxs)(t.p,{children:[`Build pages using `,(0,c.jsx)(t.code,{children:`PageBase`}),` and specific components or general purpose components like `,(0,c.jsx)(t.code,{children:`Section`}),` and `,(0,c.jsx)(t.code,{children:`Heading`}),` to divide and create hierarchy.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`return (
  <PageBase>
    <PageNav />
    <Heading siz="xl" />
    <Section>
      <Heading siz="lg" />
    </Section>
    <Section>
      <Heading siz="lg" />
    </Section>
  </PageBase>
);
`})}),`
`,(0,c.jsx)(t.h2,{id:`section-list-and-grid`,children:`Section, List and Grid`}),`
`,(0,c.jsxs)(t.p,{children:[`Layout components share similar props for `,(0,c.jsx)(t.code,{children:`color`}),`, `,(0,c.jsx)(t.code,{children:`size`}),`, which is inherited to it's children.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Use `,(0,c.jsx)(t.code,{children:`Section`}),` to divide pages into appropriate pieces. Section can be extended using `,(0,c.jsx)(t.code,{children:`padding`}),` and `,(0,c.jsx)(t.code,{children:`spacing`}),` props.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Use `,(0,c.jsx)(t.code,{children:`List`}),` and `,(0,c.jsx)(t.code,{children:`Grid`}),` to present content in lists or grid, respectively. Both have a default `,(0,c.jsx)(t.code,{children:`spacing`}),`, relative to it's `,(0,c.jsx)(t.code,{children:`size`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`If none of these works, you can use `,(0,c.jsx)(t.code,{children:`Flex`}),`, which is a general purpose layout component, containing shared props and styles that are used to build more specific components.`]}),`
`,(0,c.jsx)(t.h2,{id:`heading-and-typography`,children:`Heading and Typography`}),`
`,(0,c.jsxs)(t.p,{children:[`Use `,(0,c.jsx)(t.code,{children:`Heading`}),` for headings. Use `,(0,c.jsx)(t.code,{children:`Typography`}),` for bodytext including paragraphs, lists, and headings.`]}),`
`,(0,c.jsx)(t.h2,{id:`list-pages`,children:`List pages`}),`
`,(0,c.jsx)(t.p,{children:`Pages that contains lists of objects, for example a list of accounts or users.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`return (
  <PageBase>
    <PageNav breadcrumbs />
    <Heading siz="xl" />
    <Toolbar />
    <List />
  </PageBase>
);
`})}),`
`,(0,c.jsx)(t.h2,{id:`dashboards`,children:`Dashboards`}),`
`,(0,c.jsx)(t.p,{children:`Dashboard pages, used as a starting point for an area that focuses on a single person or company.`}),`
`,(0,c.jsx)(t.h2,{id:`settings-pages`,children:`Settings pages`}),`
`,(0,c.jsx)(t.p,{children:`Pages with settings, divided into groups.`}),`
`,(0,c.jsx)(t.h2,{id:`content-pages`,children:`Content pages`}),`
`,(0,c.jsx)(t.p,{children:`Articles, topics and other pages with content.`})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=i(),n(),t()})))()}l();export{s as default};