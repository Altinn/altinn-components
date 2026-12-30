import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,on as r}from"./iframe-DOKdghws.js";import{n as i,t as a}from"./AvatarGroup-UN69DGNt.js";import{n as o,t as s}from"./ListItem-BATohtnb.js";import{n as c,t as l}from"./List-DkJtv32b.js";import{i as u,n as d,r as f,t as p}from"./accesspackages-jEsdw3fQ.js";var m,h;function g(){return(g=t((()=>{m=`_content_7hk0i_1`,h={content:m}})))()}var _,v;function y(){return(y=t((()=>{o(),g(),_=r(),v=({name:e,icon:t,iconUrl:n,size:r=`md`,children:i,expanded:a=!1,onClick:o,badge:c,colorTheme:l,loading:u,titleAs:d=`h3`,...f})=>(0,_.jsx)(s,{as:`button`,icon:{svgElement:t,iconUrl:n,theme:`subtle`,color:l,altText:``},title:{children:e,as:d},size:r,collapsible:!u,expanded:a,onClick:o,badge:c,loading:u,...f,children:a&&(0,_.jsx)(`div`,{className:h.content,children:i})}),v.__docgenInfo={description:``,methods:[],displayName:`AccessAreaListItem`,props:{size:{defaultValue:{value:`'md'`,computed:!1},required:!1},expanded:{defaultValue:{value:`false`,computed:!1},required:!1},titleAs:{defaultValue:{value:`'h3'`,computed:!1},required:!1}}}})))()}var b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=t((()=>{b=e(n(),1),d(),u(),i(),c(),y(),x=r(),S=p[1].areas[1],C=(e,t)=>(0,x.jsxs)(x.Fragment,{children:[S.description&&(0,x.jsx)(`p`,{children:S.description}),(0,x.jsx)(l,{spacing:2,children:S.packages.map((n,r)=>(0,x.jsx)(f,{id:n.id,name:n.name,color:r<2?e:`neutral`,badge:t?(0,x.jsx)(a,{items:E}):void 0},n.id))})]}),w={title:`Access/AccessAreaListItem`,component:v,tags:[`autodocs`],args:{id:S.id,size:`md`,name:S.name,titleAs:`h3`,iconUrl:S.icon,badge:{label:`2 of 7`},colorTheme:`company`,loading:!1,shadow:`sm`,border:`none`},argTypes:{expanded:{control:{type:`boolean`}},size:{options:[`xs`,`sm`,`md`,`lg`,`xl`],control:{type:`inline-radio`}},colorTheme:{options:[`neutral`,`company`,`person`],control:{type:`select`}},shadow:{options:[`none`,`xs`,`sm`,`md`,`lg`],control:{type:`inline-radio`}},border:{options:[`none`,`solid`,`dotted`],control:{type:`select`}},titleAs:{options:[`p`,`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`div`,`span`],control:{type:`select`}}}},T={render:e=>(0,x.jsx)(l,{children:(0,x.jsx)(v,{...e,children:C(e.colorTheme)})})},E=[{name:`Linda Lavhøy`,type:`person`},{name:`Digdir`,type:`company`},{name:`Kari Nordmann`,type:`person`},{name:`Test AS`,type:`company`},{name:`Kjell Hansen`,type:`person`}],D=e=>{let[t,n]=b.useState(!1);return(0,x.jsx)(l,{spacing:2,children:(0,x.jsx)(v,{...e,colorTheme:`company`,expanded:t,onClick:()=>n(!t),badge:{label:`2 of ${S.packages.length}`},children:C(e.colorTheme)})})},O=e=>{let[t,n]=b.useState(!1);return(0,x.jsx)(l,{spacing:2,children:(0,x.jsx)(v,{...e,colorTheme:`company`,expanded:t,onClick:()=>n(!t),badge:(0,x.jsx)(a,{maxItemsCount:4,items:E}),children:C(e.colorTheme,!0)})})},k=e=>{let[t,n]=b.useState(null);return(0,x.jsx)(`div`,{children:p.map(r=>(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`},children:[(0,x.jsx)(`h2`,{children:r.name}),(0,x.jsx)(`p`,{children:r.description}),(0,x.jsx)(l,{spacing:2,children:r.areas.map(r=>(0,x.jsxs)(v,{id:r.id,name:r.name,iconUrl:r.icon,colorTheme:`neutral`,size:e.size,expanded:t===r.id,onClick:()=>n(e=>e===r.id?null:r.id),badge:{label:`0 of ${r.packages.length}`},shadow:`sm`,children:[r.description&&(0,x.jsx)(`p`,{children:r.description}),(0,x.jsx)(l,{spacing:2,children:r.packages.map(e=>(0,x.jsx)(f,{id:e.id,name:e.name},e.id))})]},r.id))})]},r.id))})},D.__docgenInfo={description:``,methods:[],displayName:`AreaWithPackages`},O.__docgenInfo={description:``,methods:[],displayName:`AreaWithPermissions`},k.__docgenInfo={description:``,methods:[],displayName:`AllAreas`},A=[`AreaListItemStory`,`AreaWithPackages`,`AreaWithPermissions`,`AllAreas`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <List>
      <AccessAreaListItem {...args}>{children(args.colorTheme)}</AccessAreaListItem>
    </List>
}`,...T.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`(args: AccessAreaListItemProps) => {
  const [expanded, setExpanded] = React.useState<boolean>(false);
  return <List spacing={2}>
      <AccessAreaListItem {...args} colorTheme="company" expanded={expanded} onClick={() => setExpanded(!expanded)} badge={{
      label: \`2 of \${testArea.packages.length}\`
    }}>
        {children(args.colorTheme)}
      </AccessAreaListItem>
    </List>;
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`(args: AccessAreaListItemProps) => {
  const [expanded, setExpanded] = React.useState<boolean>(false);
  return <List spacing={2}>
      <AccessAreaListItem {...args} colorTheme="company" expanded={expanded} onClick={() => setExpanded(!expanded)} badge={<AvatarGroup maxItemsCount={4} items={avatarItems as AvatarGroupProps['items']} />}>
        {children(args.colorTheme, true)}
      </AccessAreaListItem>
    </List>;
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`(args: AccessAreaListItemProps) => {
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
}`,...k.parameters?.docs?.source}}}})))()}j();export{k as AllAreas,T as AreaListItemStory,D as AreaWithPackages,O as AreaWithPermissions,A as __namedExportsOrder,w as default};