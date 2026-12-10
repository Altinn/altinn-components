var _=Object.defineProperty;var r=(s,a)=>_(s,"name",{value:a,configurable:!0});import{a8 as e,R as g}from"./iframe-DVBLGhVg.js";import{a as f,A as y}from"./accesspackages-BW8QJFq3.js";import{L as E}from"./ListItem-DMOfbwus.js";import{L as d}from"./List-BLcPSVwq.js";import{A as L}from"./AvatarGroup-C1PMImBK.js";import"./preload-helper-Cc2_yIPf.js";import"./Package-DymE0ixG.js";import"./Input-B8Ap1BuG.js";import"./Avatar-DGPTz-EL.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ChevronUp-Ic43CuOE.js";import"./ChevronDown-CyfTuFae.js";import"./ChevronRight-BT-5UNSI.js";import"./Flex-CfIMh9Fh.js";const P="_content_7hk0i_1",C={content:P},p=r(({name:s,icon:a,iconUrl:t,size:o="md",children:n,expanded:i=!1,onClick:j,badge:k,colorTheme:b,loading:A,titleAs:v="h3",...T})=>{const S={svgElement:a,iconUrl:t,theme:"subtle",color:b,altText:""};return e.jsx(E,{as:"button",icon:S,title:{children:s,as:v},size:o,collapsible:!A,expanded:i,onClick:j,badge:k,loading:A,...T,children:i&&e.jsx("div",{className:C.content,children:n})})},"AccessAreaListItem");p.__docgenInfo={description:"",methods:[],displayName:"AccessAreaListItem",props:{size:{defaultValue:{value:"'md'",computed:!1},required:!1},expanded:{defaultValue:{value:"false",computed:!1},required:!1},titleAs:{defaultValue:{value:"'h3'",computed:!1},required:!1}}};const c=f[1].areas[1],x=r((s,a)=>e.jsxs(e.Fragment,{children:[c.description&&e.jsx("p",{children:c.description}),e.jsx(d,{spacing:2,children:c.packages.map((t,o)=>e.jsx(y,{id:t.id,name:t.name,color:o<2?s:"neutral",badge:a?e.jsx(L,{items:I}):void 0},t.id))})]}),"children"),Q={title:"Access/AccessAreaListItem",component:p,tags:["autodocs"],args:{id:c.id,size:"md",name:c.name,titleAs:"h3",iconUrl:c.icon,badge:{label:"2 of 7"},colorTheme:"company",loading:!1,shadow:"sm",border:"none"},argTypes:{expanded:{control:{type:"boolean"}},size:{options:["xs","sm","md","lg","xl"],control:{type:"inline-radio"}},colorTheme:{options:["neutral","company","person"],control:{type:"select"}},shadow:{options:["none","xs","sm","md","lg"],control:{type:"inline-radio"}},border:{options:["none","solid","dotted"],control:{type:"select"}},titleAs:{options:["p","h1","h2","h3","h4","h5","h6","div","span"],control:{type:"select"}}}},u={render:r(s=>e.jsx(d,{children:e.jsx(p,{...s,children:x(s.colorTheme)})}),"render")},I=[{name:"Linda Lavhøy",type:"person"},{name:"Digdir",type:"company"},{name:"Kari Nordmann",type:"person"},{name:"Test AS",type:"company"},{name:"Kjell Hansen",type:"person"}],l=r(s=>{const[a,t]=g.useState(!1);return e.jsx(d,{spacing:2,children:e.jsx(p,{...s,colorTheme:"company",expanded:a,onClick:r(()=>t(!a),"onClick"),badge:{label:`2 of ${c.packages.length}`},children:x(s.colorTheme)})})},"AreaWithPackages"),m=r(s=>{const[a,t]=g.useState(!1);return e.jsx(d,{spacing:2,children:e.jsx(p,{...s,colorTheme:"company",expanded:a,onClick:r(()=>t(!a),"onClick"),badge:e.jsx(L,{maxItemsCount:4,items:I}),children:x(s.colorTheme,!0)})})},"AreaWithPermissions"),h=r(s=>{const[a,t]=g.useState(null);return e.jsx("div",{children:f.map(o=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[e.jsx("h2",{children:o.name}),e.jsx("p",{children:o.description}),e.jsx(d,{spacing:2,children:o.areas.map(n=>e.jsxs(p,{id:n.id,name:n.name,iconUrl:n.icon,colorTheme:"neutral",size:s.size,expanded:a===n.id,onClick:r(()=>t(i=>i===n.id?null:n.id),"onClick"),badge:{label:`0 of ${n.packages.length}`},shadow:"sm",children:[n.description&&e.jsx("p",{children:n.description}),e.jsx(d,{spacing:2,children:n.packages.map(i=>e.jsx(y,{id:i.id,name:i.name},i.id))})]},n.id))})]},o.id))})},"AllAreas");l.__docgenInfo={description:"",methods:[],displayName:"AreaWithPackages"};m.__docgenInfo={description:"",methods:[],displayName:"AreaWithPermissions"};h.__docgenInfo={description:"",methods:[],displayName:"AllAreas"};const X=["AreaListItemStory","AreaWithPackages","AreaWithPermissions","AllAreas"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <List>
      <AccessAreaListItem {...args}>{children(args.colorTheme)}</AccessAreaListItem>
    </List>
}`,...u.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(args: AccessAreaListItemProps) => {
  const [expanded, setExpanded] = React.useState<boolean>(false);
  return <List spacing={2}>
      <AccessAreaListItem {...args} colorTheme="company" expanded={expanded} onClick={() => setExpanded(!expanded)} badge={{
      label: \`2 of \${testArea.packages.length}\`
    }}>
        {children(args.colorTheme)}
      </AccessAreaListItem>
    </List>;
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: AccessAreaListItemProps) => {
  const [expanded, setExpanded] = React.useState<boolean>(false);
  return <List spacing={2}>
      <AccessAreaListItem {...args} colorTheme="company" expanded={expanded} onClick={() => setExpanded(!expanded)} badge={<AvatarGroup maxItemsCount={4} items={avatarItems as AvatarGroupProps['items']} />}>
        {children(args.colorTheme, true)}
      </AccessAreaListItem>
    </List>;
}`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(args: AccessAreaListItemProps) => {
  const [expanded, setExpanded] = React.useState<string | null>(null);
  return <div>
      {areaGroups.map(group => <div key={group.id} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    }}>
          <h2>{group.name}</h2>
          <p>{group.description}</p>
          <List spacing={2}>
            {group.areas.map(area => <AccessAreaListItem id={area.id} key={area.id} name={area.name} iconUrl={area.icon} colorTheme="neutral" size={args.size} expanded={expanded === area.id} onClick={() => setExpanded(prev => prev === area.id ? null : area.id)} badge={{
          label: \`0 of \${area.packages.length}\`
        }} shadow="sm">
                {area.description && <p>{area.description}</p>}
                <List spacing={2}>
                  {area.packages.map(pkg => <AccessPackageListItem id={pkg.id} key={pkg.id} name={pkg.name} />)}
                </List>
              </AccessAreaListItem>)}
          </List>
        </div>)}
    </div>;
}`,...h.parameters?.docs?.source}}};export{h as AllAreas,u as AreaListItemStory,l as AreaWithPackages,m as AreaWithPermissions,X as __namedExportsOrder,Q as default};
