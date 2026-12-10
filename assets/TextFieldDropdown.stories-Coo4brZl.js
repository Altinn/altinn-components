"use client";var J=Object.defineProperty;var m=(n,t)=>J(n,"name",{value:t,configurable:!0});import{ab as a,a8 as r,a3 as K,I as Q}from"./iframe-DVBLGhVg.js";import{B as X}from"./Badge-F4doC2N_.js";import{M as Y}from"./MenuItem-DDukmFaA.js";import{F as Z}from"./FieldBase-oBa-b773.js";import{I as ee}from"./Input-B8Ap1BuG.js";import{S as ae}from"./ChevronUp-Ic43CuOE.js";import{S as re}from"./ChevronDown-CyfTuFae.js";import{M as ne,a as te}from"./MenuListItem-Bwr8fGhS.js";import"./preload-helper-Cc2_yIPf.js";import"./Tooltip--Ig9WEP_.js";import"./CheckboxUncheckedIcon-DYkBJe5J.js";import"./RadioUncheckedIcon-DDrMsK2Y.js";import"./ItemMedia-DxVxd9HS.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./ItemLabel-BBf_cMg6.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ItemControls-1-bXc3d7.js";import"./ChevronRight-BT-5UNSI.js";import"./Typography-CtIZlnsm.js";import"./Field-DyMYvhMQ.js";import"./Label-87-EbtfX.js";const L=m((n,t)=>(a.useEffect(()=>{const l=m(d=>{const o=d.target;o.closest("button[data-context-menu-trigger]")||o.closest(".context-menu-trigger")||o.closest("button")||o.closest('[role="button"]')||n.current&&!n.current.contains(d.target)&&t?.()},"handleClickOutside");return document.addEventListener("mouseup",l),document.addEventListener("touchend",l),()=>{document.removeEventListener("mouseup",l),document.removeEventListener("touchend",l)}},[t,n]),n),"useClickOutside"),le="_dropdown_fqgmt_1",se={dropdown:le},W=m(({layout:n,size:t="auto",placement:l="left",padding:d=!0,open:o=!1,className:b,children:c,onClose:p,as:w="div"})=>{const T=a.useRef(null);L(T,p);const V=w;return r.jsx(V,{ref:T,className:K(se.dropdown,b),"data-layout":n,"data-theme":"default","data-shadow":"md","data-size":t,"data-placement":l,"data-padding":d,"data-expanded":o,children:c})},"DropdownBase");W.__docgenInfo={description:"",methods:[],displayName:"DropdownBase",props:{placement:{required:!1,tsType:{name:"union",raw:"'left' | 'right'",elements:[{name:"literal",value:"'left'"},{name:"literal",value:"'right'"}]},description:"",defaultValue:{value:"'left'",computed:!1}},layout:{required:!1,tsType:{name:"union",raw:"'mobile' | 'desktop'",elements:[{name:"literal",value:"'mobile'"},{name:"literal",value:"'desktop'"}]},description:""},padding:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},open:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'auto' | 'lg'",elements:[{name:"literal",value:"'auto'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'auto'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},as:{required:!1,tsType:{name:"union",raw:"'nav' | 'div' | 'menu'",elements:[{name:"literal",value:"'nav'"},{name:"literal",value:"'div'"},{name:"literal",value:"'menu'"}]},description:"",defaultValue:{value:"'div'",computed:!1}}}};const oe="_container_8jcxe_1",ie="_input_8jcxe_7",de="_badge_8jcxe_15",ue="_dropdownTrigger_8jcxe_36",me="_dropdown_8jcxe_36",h={container:oe,input:ie,badge:de,dropdownTrigger:ue,dropdown:me},R=m(({label:n,helperText:t,value:l="",onChange:d,options:o,validate:b,badge:c,disabled:p,size:w,color:T,className:V,...M})=>{const x=a.useId(),[i,g]=a.useState(!1),[u,I]=a.useState(l),[D,F]=a.useState(-1),[E,A]=a.useState(null),$=a.useRef(null),N=a.useRef(null),U=a.useRef(null);L($,()=>{i&&(g(!1),F(-1))});const v=a.useMemo(()=>u?o.filter(e=>e.label.toLowerCase().includes(u.toLowerCase())):o,[u,o]);a.useEffect(()=>{I(l)},[l]),a.useEffect(()=>{if(!b)return;const e=setTimeout(()=>{const s=b(u);A(typeof s=="string"?s:s?null:"Invalid value")},300);return()=>clearTimeout(e)},[u,b]),a.useEffect(()=>{if(p||!u)return;const e=v.some(s=>s.label.toLowerCase()===u.toLowerCase());v.length>0&&!e&&!i?g(!0):i&&v.length===0&&g(!1)},[u,v,i,p]);const z=a.useCallback(e=>{const s=e.target.value;I(s),d?.(s)},[d]),H=a.useCallback(e=>{I(e.label),d?.(e.value),g(!1),F(-1),N.current?.focus()},[d]),G=a.useCallback(()=>{p||(i?(g(!1),F(-1)):v.length>0&&g(!0))},[p,i,v.length]),P=E?"danger":T;return r.jsx(Z,{size:w,color:P,label:n,helperText:E||t,className:V,children:r.jsxs("div",{className:h.container,ref:$,children:[r.jsx(ee,{...M,ref:N,value:u,onChange:z,disabled:p,size:w,color:P,className:h.input,role:"combobox","aria-expanded":i,"aria-controls":x,"aria-autocomplete":"list","aria-activedescendant":D>=0?`${x}-option-${D}`:void 0,"aria-invalid":!!E,"aria-describedby":E?`${x}-error`:void 0,"data-has-badge":!!c}),c&&r.jsx("span",{className:h.badge,children:r.jsx(X,{label:c.label,color:c.color,variant:c.variant||"subtle",size:"sm"})}),r.jsx("button",{type:"button",className:h.dropdownTrigger,onClick:G,disabled:p,"aria-label":i?"Close dropdown":"Open dropdown",tabIndex:-1,children:r.jsx(Q,{svgElement:i?ae:re})}),r.jsx(W,{open:i,onClose:m(()=>g(!1),"onClose"),as:"div",className:h.dropdown,children:r.jsx("div",{id:x,ref:U,role:"listbox",children:r.jsx(ne,{role:"group",children:v.map((e,s)=>r.jsx(te,{children:r.jsx(Y,{id:`${x}-option-${s}`,role:"option","aria-selected":e.value===l,"data-active":D===s,onClick:m(()=>!e.disabled&&H(e),"onClick"),disabled:e.disabled,as:"div",title:e.label,badge:e.badge})},e.value))})})})]})})},"TextFieldDropdown");R.__docgenInfo={description:"",methods:[],displayName:"TextFieldDropdown",props:{label:{required:!1,tsType:{name:"intersection['label']",raw:"FieldBaseProps['label']"},description:""},helperText:{required:!1,tsType:{name:"intersection['helperText']",raw:"FieldBaseProps['helperText']"},description:""},value:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},options:{required:!0,tsType:{name:"Array",elements:[{name:"TextFieldDropdownOption"}],raw:"TextFieldDropdownOption[]"},description:""},validate:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => boolean | string",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"union",raw:"boolean | string",elements:[{name:"boolean"},{name:"string"}]}}},description:""},badge:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  label: string;
  color: BadgeColor;
  variant?: BadgeVariant;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"color",value:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}],required:!0}},{key:"variant",value:{name:"union",raw:"'subtle' | 'strong' | 'outline' | 'dotted' | 'tinted' | 'base' | 'text'",elements:[{name:"literal",value:"'subtle'"},{name:"literal",value:"'strong'"},{name:"literal",value:"'outline'"},{name:"literal",value:"'dotted'"},{name:"literal",value:"'tinted'"},{name:"literal",value:"'base'"},{name:"literal",value:"'text'"}],required:!1}}]}},description:""}},composes:["Omit"]};const Re={title:"Forms/TextFieldDropdown",component:R,parameters:{layout:"padded"},tags:["autodocs"]},f=[{value:"john@example.com",label:"john@example.com"},{value:"jane@example.com",label:"jane@example.com"},{value:"bob@example.com",label:"bob@example.com"},{value:"alice@company.com",label:"alice@company.com"},{value:"matias@gmail.com",label:"matias@gmail.com"}],q={args:{label:"E-postadresse",placeholder:"Enter email",options:f}},S={args:{label:"E-postadresse",value:"matias@gmail.com",options:f,badge:{label:"Verifisert",color:"success",variant:"subtle"}}},j={args:{label:"E-postadresse",placeholder:"Select or enter email",options:[{value:"verified@example.com",label:"verified@example.com",badge:{label:"Verified",color:"success",variant:"subtle"}},{value:"unverified@example.com",label:"unverified@example.com",badge:{label:"Unverified",color:"warning",variant:"subtle"}},{value:"blocked@example.com",label:"blocked@example.com",badge:{label:"Blocked",color:"danger",variant:"subtle"}},{value:"pending@example.com",label:"pending@example.com",badge:{label:"Pending",color:"info",variant:"subtle"}}]}},C={args:{label:"E-postadresse",placeholder:"Enter valid email",options:f,helperText:"Please enter a valid email address",validate:m(n=>n?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)?!0:"Please enter a valid email address":"Email is required","validate")}},y=m(n=>{const[t,l]=a.useState("");return r.jsxs("div",{children:[r.jsx(R,{...n,value:t,onChange:l,label:"E-postadresse",placeholder:"Select or enter email",options:f,helperText:`Current value: ${t||"none"}`}),r.jsxs("div",{style:{marginTop:"1rem",padding:"1rem",background:"#f5f5f5",borderRadius:"4px"},children:[r.jsx("strong",{children:"Selected value:"})," ",t||"none"]})]})},"Controlled"),O={args:{label:"E-postadresse",value:"user@example.com",options:f,disabled:!0,helperText:"This field is disabled"}},_={args:{label:"E-postadresse",placeholder:"Enter or select email",options:f,helperText:"We will send a verification email to this address"}},k={args:{label:"E-postadresse",placeholder:"Enter email",options:[],helperText:"No suggestions available - enter your email address"}},B={args:{label:"Select User",placeholder:"Search users",options:Array.from({length:50},(n,t)=>({value:`user${t}@example.com`,label:`user${t}@example.com`})),helperText:"Scroll through the dropdown to see all options"}};y.__docgenInfo={description:"",methods:[],displayName:"Controlled",props:{label:{required:!1,tsType:{name:"intersection['label']",raw:"FieldBaseProps['label']"},description:""},helperText:{required:!1,tsType:{name:"intersection['helperText']",raw:"FieldBaseProps['helperText']"},description:""},value:{required:!1,tsType:{name:"string"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},options:{required:!0,tsType:{name:"Array",elements:[{name:"TextFieldDropdownOption"}],raw:"TextFieldDropdownOption[]"},description:""},validate:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => boolean | string",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"union",raw:"boolean | string",elements:[{name:"boolean"},{name:"string"}]}}},description:""},badge:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  label: string;
  color: BadgeColor;
  variant?: BadgeVariant;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"color",value:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}],required:!0}},{key:"variant",value:{name:"union",raw:"'subtle' | 'strong' | 'outline' | 'dotted' | 'tinted' | 'base' | 'text'",elements:[{name:"literal",value:"'subtle'"},{name:"literal",value:"'strong'"},{name:"literal",value:"'outline'"},{name:"literal",value:"'dotted'"},{name:"literal",value:"'tinted'"},{name:"literal",value:"'base'"},{name:"literal",value:"'text'"}],required:!1}}]}},description:""}},composes:["Omit"]};const $e=["Default","WithBadge","WithOptionBadges","WithValidation","Controlled","Disabled","WithHelperText","EmptyOptions","ManyOptions"];q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    placeholder: 'Enter email',
    options: emailOptions
  }
}`,...q.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    value: 'matias@gmail.com',
    options: emailOptions,
    badge: {
      label: 'Verifisert',
      color: 'success',
      variant: 'subtle'
    }
  }
}`,...S.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    placeholder: 'Select or enter email',
    options: [{
      value: 'verified@example.com',
      label: 'verified@example.com',
      badge: {
        label: 'Verified',
        color: 'success',
        variant: 'subtle'
      }
    }, {
      value: 'unverified@example.com',
      label: 'unverified@example.com',
      badge: {
        label: 'Unverified',
        color: 'warning',
        variant: 'subtle'
      }
    }, {
      value: 'blocked@example.com',
      label: 'blocked@example.com',
      badge: {
        label: 'Blocked',
        color: 'danger',
        variant: 'subtle'
      }
    }, {
      value: 'pending@example.com',
      label: 'pending@example.com',
      badge: {
        label: 'Pending',
        color: 'info',
        variant: 'subtle'
      }
    }]
  }
}`,...j.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    placeholder: 'Enter valid email',
    options: emailOptions,
    helperText: 'Please enter a valid email address',
    validate: (value: string) => {
      if (!value) return 'Email is required';
      const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      return emailRegex.test(value) ? true : 'Please enter a valid email address';
    }
  }
}`,...C.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args: TextFieldDropdownProps) => {
  const [value, setValue] = useState('');
  return <div>
      <TextFieldDropdown {...args} value={value} onChange={setValue} label="E-postadresse" placeholder="Select or enter email" options={emailOptions} helperText={\`Current value: \${value || 'none'}\`} />
      <div style={{
      marginTop: '1rem',
      padding: '1rem',
      background: '#f5f5f5',
      borderRadius: '4px'
    }}>
        <strong>Selected value:</strong> {value || 'none'}
      </div>
    </div>;
}`,...y.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    value: 'user@example.com',
    options: emailOptions,
    disabled: true,
    helperText: 'This field is disabled'
  }
}`,...O.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    placeholder: 'Enter or select email',
    options: emailOptions,
    helperText: 'We will send a verification email to this address'
  }
}`,..._.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    placeholder: 'Enter email',
    options: [],
    helperText: 'No suggestions available - enter your email address'
  }
}`,...k.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Select User',
    placeholder: 'Search users',
    options: Array.from({
      length: 50
    }, (_, i) => ({
      value: \`user\${i}@example.com\`,
      label: \`user\${i}@example.com\`
    })),
    helperText: 'Scroll through the dropdown to see all options'
  }
}`,...B.parameters?.docs?.source}}};export{y as Controlled,q as Default,O as Disabled,k as EmptyOptions,B as ManyOptions,S as WithBadge,_ as WithHelperText,j as WithOptionBadges,C as WithValidation,$e as __namedExportsOrder,Re as default};
