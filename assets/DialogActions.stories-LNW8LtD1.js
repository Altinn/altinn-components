var j=Object.defineProperty;var A=(t,k)=>j(t,"name",{value:k,configurable:!0});import{aa as I,a7 as s}from"./iframe-B6iwKedt.js";import{D as f}from"./DialogActions-BFstDo0f.js";import{S as B}from"./Section-DoMk1D1b.js";import{S as D}from"./Switch-DDuKAw-P.js";const e={id:"primary",priority:"primary",label:"Til rapportering"},r={id:"secondary",priority:"secondary",label:"Gi tilbakemelding"},a=[{id:"tertiary-1",priority:"tertiary",label:"Last ned kvittering"},{id:"tertiary-2",priority:"tertiary",label:"Be om utsettelse"},{id:"tertiary-3",priority:"tertiary",label:"Trekk innsendingen"},{id:"tertiary-4",priority:"tertiary",label:"Slett"}],P={title:"Inbox/Dialog/DialogActions",component:f,args:{items:[e,r]}},n={},i={args:{items:[e]}},o={args:{items:[r]}},d={args:{items:[e,r,a[0]]}},c={args:{items:[e,r,...a]}},m={args:{items:[a[0],r,a[1],e]}},l={args:{items:[e,{...r,hidden:!0},a[0],{...a[1],hidden:!0}]}},p={args:{items:[e,{...r,disabled:!0}],hiddenItemsLabel:"+ 2 handlinger du ikke har tilgang til.",hiddenItemsTooltip:"Avsender har skjult disse fordi du ikke har tilgang."}},y={args:{items:[],hiddenItemsLabel:"+ 1 handling du ikke har tilgang til."}},g={args:{items:[{...e,disabled:!0},r,a[0]]}},u={args:{items:[{...e,loading:!0},r,a[0]]}},h={args:{items:[e,r,...a]},decorators:[t=>s.jsx("div",{style:{maxWidth:"20rem"},children:s.jsx(t,{})})]},S={args:{items:[{...e,label:"Les mer på siden for aksjonærregisteroppgaven"},r]},decorators:[t=>s.jsx("div",{style:{maxWidth:"20rem"},children:s.jsx(t,{})})]},b={render:A(function(k){const[x,L]=I.useState(!1),v=[...k.items,{id:"delete",priority:"tertiary",label:"Slett",hidden:!x}];return s.jsxs(B,{spacing:6,children:[s.jsx(D,{name:"in-bin",value:"1",label:"Flytt dialogen til papirkurven",checked:x,onChange:A(()=>L(!x),"onChange")}),s.jsx(f,{items:v})]})},"Render")},O=["Default","PrimaryOnly","SecondaryOnly","WithTertiary","MaxActions","SortedByPriority","HiddenActions","WithHiddenItemsLabel","OnlyHiddenItemsLabel","PrimaryDisabled","PrimaryLoading","NarrowContainer","LongLabel","ActionAddedAtRuntime"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary]
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    items: [secondary]
  }
}`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, secondary, tertiary[0]]
  }
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, secondary, ...tertiary]
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    items: [tertiary[0], secondary, tertiary[1], primary]
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, {
      ...secondary,
      hidden: true
    }, tertiary[0], {
      ...tertiary[1],
      hidden: true
    }]
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, {
      ...secondary,
      disabled: true
    }],
    hiddenItemsLabel: '+ 2 handlinger du ikke har tilgang til.',
    hiddenItemsTooltip: 'Avsender har skjult disse fordi du ikke har tilgang.'
  }
}`,...p.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    items: [],
    hiddenItemsLabel: '+ 1 handling du ikke har tilgang til.'
  }
}`,...y.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      ...primary,
      disabled: true
    }, secondary, tertiary[0]]
  }
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      ...primary,
      loading: true
    }, secondary, tertiary[0]]
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    items: [primary, secondary, ...tertiary]
  },
  decorators: [Story => <div style={{
    maxWidth: '20rem'
  }}>
        <Story />
      </div>]
}`,...h.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const R=Object.freeze(Object.defineProperty({__proto__:null,ActionAddedAtRuntime:b,Default:n,HiddenActions:l,LongLabel:S,MaxActions:c,NarrowContainer:h,OnlyHiddenItemsLabel:y,PrimaryDisabled:g,PrimaryLoading:u,PrimaryOnly:i,SecondaryOnly:o,SortedByPriority:m,WithHiddenItemsLabel:p,WithTertiary:d,__namedExportsOrder:O,default:P},Symbol.toStringTag,{value:"Module"}));export{b as A,n as D,l as H,c as M,h as N,g as P,o as S,d as W,R as a,u as b,i as c,m as d};
