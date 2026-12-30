import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Dn as r,Mt as i,kt as a,on as o}from"./iframe-DOKdghws.js";import{n as s,t as c}from"./ChevronDown-cPU6f_76.js";import{n as l,t as ee}from"./ChevronUp-CUJweU-P.js";import{n as u,t as te}from"./Badge-th8Uhylr.js";import{n as d,t as ne}from"./Input-DrPc4mHb.js";import{n as f,t as re}from"./FieldBase-dbKkq8IE.js";import{i as p,n as m,r as ie,t as ae}from"./MenuListItem-DUuO9cr0.js";import{n as h,t as oe}from"./MenuItem-BYU03FPD.js";var g,_;function v(){return(v=t((()=>{g=r(),_=(e,t)=>((0,g.useEffect)(()=>{let n=n=>{let r=n.target;r.closest(`button[data-context-menu-trigger]`)||r.closest(`.context-menu-trigger`)||r.closest(`button`)||r.closest(`[role="button"]`)||e.current&&!e.current.contains(n.target)&&t?.()};return document.addEventListener(`mouseup`,n),document.addEventListener(`touchend`,n),()=>{document.removeEventListener(`mouseup`,n),document.removeEventListener(`touchend`,n)}},[t,e]),e)})))()}var y,b;function x(){return(x=t((()=>{y=`_dropdown_fqgmt_1`,b={dropdown:y}})))()}var S,C,w,T;function E(){return(E=t((()=>{S=e(i(),1),C=r(),v(),x(),w=o(),T=({layout:e,size:t=`auto`,placement:n=`left`,padding:r=!0,open:i=!1,className:a,children:o,onClose:s,as:c=`div`})=>{let l=(0,C.useRef)(null);return _(l,s),(0,w.jsx)(c,{ref:l,className:(0,S.default)(b.dropdown,a),"data-layout":e,"data-theme":`default`,"data-shadow":`md`,"data-size":t,"data-placement":n,"data-padding":r,"data-expanded":i,children:o})},T.__docgenInfo={description:``,methods:[],displayName:`DropdownBase`,props:{placement:{required:!1,tsType:{name:`union`,raw:`'left' | 'right'`,elements:[{name:`literal`,value:`'left'`},{name:`literal`,value:`'right'`}]},description:``,defaultValue:{value:`'left'`,computed:!1}},layout:{required:!1,tsType:{name:`union`,raw:`'mobile' | 'desktop'`,elements:[{name:`literal`,value:`'mobile'`},{name:`literal`,value:`'desktop'`}]},description:``},padding:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},open:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},size:{required:!1,tsType:{name:`union`,raw:`'auto' | 'lg'`,elements:[{name:`literal`,value:`'auto'`},{name:`literal`,value:`'lg'`}]},description:``,defaultValue:{value:`'auto'`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``},onClose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},as:{required:!1,tsType:{name:`union`,raw:`'nav' | 'div' | 'menu'`,elements:[{name:`literal`,value:`'nav'`},{name:`literal`,value:`'div'`},{name:`literal`,value:`'menu'`}]},description:``,defaultValue:{value:`'div'`,computed:!1}}}}})))()}var D,O,k,A,j,M,N,P;function F(){return(F=t((()=>{D=`_container_8jcxe_1`,O=`_input_8jcxe_7`,k=`_badge_8jcxe_15`,A=`_dropdownTrigger_8jcxe_36`,j=`_dropdown_8jcxe_36`,M=`_menuItem_8jcxe_81`,N=`_optionBadge_8jcxe_88`,P={container:D,input:O,badge:k,dropdownTrigger:A,dropdown:j,menuItem:M,optionBadge:N}})))()}var I,L,R;function z(){return(z=t((()=>{s(),l(),I=r(),v(),u(),E(),n(),p(),m(),h(),f(),d(),F(),L=o(),R=({label:e,helperText:t,value:n=``,onChange:r,options:i,validate:o,badge:s,disabled:l,size:u,color:d,className:f,...p})=>{let m=(0,I.useId)(),[h,g]=(0,I.useState)(!1),[v,y]=(0,I.useState)(n),[b,x]=(0,I.useState)(-1),[S,C]=(0,I.useState)(null),w=(0,I.useRef)(null),E=(0,I.useRef)(null),D=(0,I.useRef)(null);_(w,()=>{h&&(g(!1),x(-1))});let O=(0,I.useMemo)(()=>v?i.filter(e=>e.label.toLowerCase().includes(v.toLowerCase())):i,[v,i]);(0,I.useEffect)(()=>{y(n)},[n]),(0,I.useEffect)(()=>{if(!o)return;let e=setTimeout(()=>{let e=o(v);C(typeof e==`string`?e:e?null:`Invalid value`)},300);return()=>clearTimeout(e)},[v,o]),(0,I.useEffect)(()=>{if(l||!v)return;let e=O.some(e=>e.label.toLowerCase()===v.toLowerCase());O.length>0&&!e&&!h?g(!0):h&&O.length===0&&g(!1)},[v,O,h,l]);let k=(0,I.useCallback)(e=>{let t=e.target.value;y(t),r?.(t)},[r]),A=(0,I.useCallback)(e=>{y(e.label),r?.(e.value),g(!1),x(-1),E.current?.focus()},[r]),j=(0,I.useCallback)(()=>{l||(h?(g(!1),x(-1)):O.length>0&&g(!0))},[l,h,O.length]),M=S?`danger`:d;return(0,L.jsx)(re,{size:u,color:M,label:e,helperText:S||t,className:f,children:(0,L.jsxs)(`div`,{className:P.container,ref:w,children:[(0,L.jsx)(ne,{...p,ref:E,value:v,onChange:k,disabled:l,size:u,color:M,className:P.input,role:`combobox`,"aria-expanded":h,"aria-controls":m,"aria-autocomplete":`list`,"aria-activedescendant":b>=0?`${m}-option-${b}`:void 0,"aria-invalid":!!S,"aria-describedby":S?`${m}-error`:void 0,"data-has-badge":!!s}),s&&(0,L.jsx)(`span`,{className:P.badge,children:(0,L.jsx)(te,{label:s.label,color:s.color,variant:s.variant||`subtle`,size:`sm`})}),(0,L.jsx)(`button`,{type:`button`,className:P.dropdownTrigger,onClick:j,disabled:l,"aria-label":h?`Close dropdown`:`Open dropdown`,tabIndex:-1,children:(0,L.jsx)(a,{svgElement:h?ee:c})}),(0,L.jsx)(T,{open:h,onClose:()=>g(!1),as:`div`,className:P.dropdown,children:(0,L.jsx)(`div`,{id:m,ref:D,role:`listbox`,children:(0,L.jsx)(ie,{role:`group`,children:O.map((e,t)=>(0,L.jsx)(ae,{children:(0,L.jsx)(oe,{id:`${m}-option-${t}`,role:`option`,"aria-selected":e.value===n,"data-active":b===t,onClick:()=>!e.disabled&&A(e),disabled:e.disabled,as:`div`,title:e.label,badge:e.badge})},e.value))})})})]})})},R.__docgenInfo={description:``,methods:[],displayName:`TextFieldDropdown`,props:{label:{required:!1,tsType:{name:`intersection['label']`,raw:`FieldBaseProps['label']`},description:``},helperText:{required:!1,tsType:{name:`intersection['helperText']`,raw:`FieldBaseProps['helperText']`},description:``},value:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`''`,computed:!1}},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:``},options:{required:!0,tsType:{name:`Array`,elements:[{name:`TextFieldDropdownOption`}],raw:`TextFieldDropdownOption[]`},description:``},validate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => boolean | string`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}]}}},description:``},badge:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  label: string;
  color: BadgeColor;
  variant?: BadgeVariant;
}`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}],required:!0}},{key:`variant`,value:{name:`union`,raw:`'subtle' | 'strong' | 'outline' | 'dotted' | 'tinted' | 'base' | 'text'`,elements:[{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'strong'`},{name:`literal`,value:`'outline'`},{name:`literal`,value:`'dotted'`},{name:`literal`,value:`'tinted'`},{name:`literal`,value:`'base'`},{name:`literal`,value:`'text'`}],required:!1}}]}},description:``}},composes:[`Omit`]}})))()}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function se(){return(se=t((()=>{B=r(),z(),V=o(),H={title:`Forms/TextFieldDropdown`,component:R,parameters:{layout:`padded`},tags:[`autodocs`]},U=[{value:`john@example.com`,label:`john@example.com`},{value:`jane@example.com`,label:`jane@example.com`},{value:`bob@example.com`,label:`bob@example.com`},{value:`alice@company.com`,label:`alice@company.com`},{value:`matias@gmail.com`,label:`matias@gmail.com`}],W={args:{label:`E-postadresse`,placeholder:`Enter email`,options:U}},G={args:{label:`E-postadresse`,value:`matias@gmail.com`,options:U,badge:{label:`Verifisert`,color:`success`,variant:`subtle`}}},K={args:{label:`E-postadresse`,placeholder:`Select or enter email`,options:[{value:`verified@example.com`,label:`verified@example.com`,badge:{label:`Verified`,color:`success`,variant:`subtle`}},{value:`unverified@example.com`,label:`unverified@example.com`,badge:{label:`Unverified`,color:`warning`,variant:`subtle`}},{value:`blocked@example.com`,label:`blocked@example.com`,badge:{label:`Blocked`,color:`danger`,variant:`subtle`}},{value:`pending@example.com`,label:`pending@example.com`,badge:{label:`Pending`,color:`info`,variant:`subtle`}}]}},q={args:{label:`E-postadresse`,placeholder:`Enter valid email`,options:U,helperText:`Please enter a valid email address`,validate:e=>e?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?!0:`Please enter a valid email address`:`Email is required`}},J=e=>{let[t,n]=(0,B.useState)(``);return(0,V.jsxs)(`div`,{children:[(0,V.jsx)(R,{...e,value:t,onChange:n,label:`E-postadresse`,placeholder:`Select or enter email`,options:U,helperText:`Current value: ${t||`none`}`}),(0,V.jsxs)(`div`,{style:{marginTop:`1rem`,padding:`1rem`,background:`#f5f5f5`,borderRadius:`4px`},children:[(0,V.jsx)(`strong`,{children:`Selected value:`}),` `,t||`none`]})]})},Y={args:{label:`E-postadresse`,value:`user@example.com`,options:U,disabled:!0,helperText:`This field is disabled`}},X={args:{label:`E-postadresse`,placeholder:`Enter or select email`,options:U,helperText:`We will send a verification email to this address`}},Z={args:{label:`E-postadresse`,placeholder:`Enter email`,options:[],helperText:`No suggestions available - enter your email address`}},Q={args:{label:`Select User`,placeholder:`Search users`,options:Array.from({length:50},(e,t)=>({value:`user${t}@example.com`,label:`user${t}@example.com`})),helperText:`Scroll through the dropdown to see all options`}},J.__docgenInfo={description:``,methods:[],displayName:`Controlled`,props:{label:{required:!1,tsType:{name:`intersection['label']`,raw:`FieldBaseProps['label']`},description:``},helperText:{required:!1,tsType:{name:`intersection['helperText']`,raw:`FieldBaseProps['helperText']`},description:``},value:{required:!1,tsType:{name:`string`},description:``},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:``},options:{required:!0,tsType:{name:`Array`,elements:[{name:`TextFieldDropdownOption`}],raw:`TextFieldDropdownOption[]`},description:``},validate:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: string) => boolean | string`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`union`,raw:`boolean | string`,elements:[{name:`boolean`},{name:`string`}]}}},description:``},badge:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  label: string;
  color: BadgeColor;
  variant?: BadgeVariant;
}`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`color`,value:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}],required:!0}},{key:`variant`,value:{name:`union`,raw:`'subtle' | 'strong' | 'outline' | 'dotted' | 'tinted' | 'base' | 'text'`,elements:[{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'strong'`},{name:`literal`,value:`'outline'`},{name:`literal`,value:`'dotted'`},{name:`literal`,value:`'tinted'`},{name:`literal`,value:`'base'`},{name:`literal`,value:`'text'`}],required:!1}}]}},description:``}},composes:[`Omit`]},$=[`Default`,`WithBadge`,`WithOptionBadges`,`WithValidation`,`Controlled`,`Disabled`,`WithHelperText`,`EmptyOptions`,`ManyOptions`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    placeholder: 'Enter email',
    options: emailOptions
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`(args: TextFieldDropdownProps) => {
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    value: 'user@example.com',
    options: emailOptions,
    disabled: true,
    helperText: 'This field is disabled'
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    placeholder: 'Enter or select email',
    options: emailOptions,
    helperText: 'We will send a verification email to this address'
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'E-postadresse',
    placeholder: 'Enter email',
    options: [],
    helperText: 'No suggestions available - enter your email address'
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}se();export{J as Controlled,W as Default,Y as Disabled,Z as EmptyOptions,Q as ManyOptions,G as WithBadge,X as WithHelperText,K as WithOptionBadges,q as WithValidation,$ as __namedExportsOrder,H as default};