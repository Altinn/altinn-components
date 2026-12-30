import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,on as r}from"./iframe-DOKdghws.js";import{n as i,t as a}from"./Switch-DpA3X7-s.js";import{n as o,t as s}from"./DialogActions-FE30v10Q.js";import{n as c,t as l}from"./Section-CtdSFv9d.js";var u=t({ActionAddedAtRuntime:()=>A,Default:()=>_,HiddenActions:()=>C,LongLabel:()=>k,MaxActions:()=>x,NarrowContainer:()=>O,OnlyHiddenItemsLabel:()=>T,PrimaryDisabled:()=>E,PrimaryLoading:()=>D,PrimaryOnly:()=>v,SecondaryOnly:()=>y,SortedByPriority:()=>S,WithHiddenItemsLabel:()=>w,WithTertiary:()=>b,__namedExportsOrder:()=>j,default:()=>g}),d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{d=n(),c(),i(),o(),f=r(),p={id:`primary`,priority:`primary`,label:`Til rapportering`},m={id:`secondary`,priority:`secondary`,label:`Gi tilbakemelding`},h=[{id:`tertiary-1`,priority:`tertiary`,label:`Last ned kvittering`},{id:`tertiary-2`,priority:`tertiary`,label:`Be om utsettelse`},{id:`tertiary-3`,priority:`tertiary`,label:`Trekk innsendingen`},{id:`tertiary-4`,priority:`tertiary`,label:`Slett`}],g={title:`Inbox/Dialog/DialogActions`,component:s,args:{items:[p,m]}},_={},v={args:{items:[p]}},y={args:{items:[m]}},b={args:{items:[p,m,h[0]]}},x={args:{items:[p,m,...h]}},S={args:{items:[h[0],m,h[1],p]}},C={args:{items:[p,{...m,hidden:!0},h[0],{...h[1],hidden:!0}]}},w={args:{items:[p,{...m,disabled:!0}],hiddenItemsLabel:`+ 2 handlinger du ikke har tilgang til.`,hiddenItemsTooltip:`Avsender har skjult disse fordi du ikke har tilgang.`}},T={args:{items:[],hiddenItemsLabel:`+ 1 handling du ikke har tilgang til.`}},E={args:{items:[{...p,disabled:!0},m,h[0]]}},D={args:{items:[{...p,loading:!0},m,h[0]]}},O={args:{items:[p,m,...h]},decorators:[e=>(0,f.jsx)(`div`,{style:{maxWidth:`20rem`},children:(0,f.jsx)(e,{})})]},k={args:{items:[{...p,label:`Les mer på siden for aksjonærregisteroppgaven`},m]},decorators:[e=>(0,f.jsx)(`div`,{style:{maxWidth:`20rem`},children:(0,f.jsx)(e,{})})]},A={render:function(e){let[t,n]=(0,d.useState)(!1),r=[...e.items,{id:`delete`,priority:`tertiary`,label:`Slett`,hidden:!t}];return(0,f.jsxs)(l,{spacing:6,children:[(0,f.jsx)(a,{name:`in-bin`,value:`1`,label:`Flytt dialogen til papirkurven`,checked:t,onChange:()=>n(!t)}),(0,f.jsx)(s,{items:r})]})}},j=[`Default`,`PrimaryOnly`,`SecondaryOnly`,`WithTertiary`,`MaxActions`,`SortedByPriority`,`HiddenActions`,`WithHiddenItemsLabel`,`OnlyHiddenItemsLabel`,`PrimaryDisabled`,`PrimaryLoading`,`NarrowContainer`,`LongLabel`,`ActionAddedAtRuntime`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary]
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    items: [secondary]
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, secondary, tertiary[0]]
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, secondary, ...tertiary]
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    items: [tertiary[0], secondary, tertiary[1], primary]
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, {
      ...secondary,
      hidden: true
    }, tertiary[0], {
      ...tertiary[1],
      hidden: true
    }]
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, {
      ...secondary,
      disabled: true
    }],
    hiddenItemsLabel: '+ 2 handlinger du ikke har tilgang til.',
    hiddenItemsTooltip: 'Avsender har skjult disse fordi du ikke har tilgang.'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    items: [],
    hiddenItemsLabel: '+ 1 handling du ikke har tilgang til.'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      ...primary,
      disabled: true
    }, secondary, tertiary[0]]
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      ...primary,
      loading: true
    }, secondary, tertiary[0]]
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, secondary, ...tertiary]
  },
  decorators: [Story => <div style={{
    maxWidth: '20rem'
  }}>
        <Story />
      </div>]
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      ...primary,
      label: 'Les mer på siden for aksjonærregisteroppgaven'
    }, secondary]
  },
  decorators: [Story => <div style={{
    maxWidth: '20rem'
  }}>
        <Story />
      </div>]
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [inBin, setInBin] = useState(false);
    const items: DialogActionButtonProps[] = [...args.items, {
      id: 'delete',
      priority: 'tertiary',
      label: 'Slett',
      hidden: !inBin
    }];
    return <Section spacing={6}>
        <Switch name="in-bin" value="1" label="Flytt dialogen til papirkurven" checked={inBin} onChange={() => setInBin(!inBin)} />
        <DialogActions items={items} />
      </Section>;
  }
}`,...A.parameters?.docs?.source}}}})))()}export{x as a,D as c,S as d,b as f,C as i,v as l,_ as n,O as o,M as p,u as r,E as s,A as t,y as u};