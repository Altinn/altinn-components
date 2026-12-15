var d=Object.defineProperty;var s=(i,n)=>d(i,"name",{value:n,configurable:!0});import{ak as a,a8 as e,r as c,v as t,C as o,i as l}from"./iframe-DqSyBMGT.js";import{L as p,I as h,a as m,A as x,d as j,e as u,C as g,B as b,O as f,c as v,b as y,S as I,D as w}from"./ListItem.stories-DEOZ1CZ5.js";import"./preload-helper-Cc2_yIPf.js";import"./TeddyBear-CEQWu5l-.js";import"./Cog-Y9B6PzHk.js";import"./ClockDashed-BN6X6bcX.js";import"./Pencil-ChK4InA4.js";import"./ListItem-BDQqNYd1.js";import"./Input-BFZm6KaQ.js";import"./Avatar-DTTJ-Bd5.js";import"./AvatarGroup-DhAAxXsb.js";import"./Badge-CIqwrVG2.js";import"./Tooltip-ClIXcbad.js";import"./Heading-HnyCx9kz.js";import"./useHighlightedText-qSgGyv2z.js";import"./ChevronUp-BtJ2hLSr.js";import"./ChevronDown-D1-xfY59.js";import"./ChevronRight-Duyu8k4p.js";import"./List-BtKVjncw.js";import"./Flex-CwAM5gie.js";import"./Section-D6H9ew_u.js";import"./ContextMenu-DS1PP0aQ.js";import"./useDropdownMenuController-B4F_QzsP.js";import"./useIsDesktop-BMxyWxNI.js";import"./Dropdown-CPhiQGv5.js";import"./SearchField-8f1qdIm9.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-zOiRREI0.js";import"./MenuListItem-C6vACQvb.js";import"./MenuListDivider-D2yAu7uk.js";import"./MenuItem-XHu9ctfe.js";import"./CheckboxUncheckedIcon-AiB3BezT.js";import"./RadioUncheckedIcon-CeWM9V9x.js";import"./ItemMedia-BQvcgHPt.js";import"./ItemLabel-DoXNKUEy.js";import"./ItemControls-Eg0OR_Sx.js";import"./FieldBase-BtxgQ9_6.js";import"./Typography-DaLgICdB.js";import"./Field-NEObCIEj.js";import"./Label-CVI4aP1N.js";import"./useMenu-CjqaLzf9.js";import"./InformationSquare-5YUyjLX7.js";import"./Switch-BYlHTs9B.js";function r(i){const n={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...a(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:p}),`
`,e.jsx(n.h1,{id:"listitem",children:"ListItem"}),`
`,e.jsxs(n.p,{children:["A ",e.jsx(n.code,{children:"ListItem"})," represents a piece of content; a page, person or an object."]}),`
`,e.jsx(t,{}),`
`,e.jsx(n.h2,{id:"how-to-use",children:"How to use"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { ListItem } from "@altinn/altinn-components";
import { TeddyBearIcon } from "@navikt/aksel-icons";

<ListItem
  title="Title"
  icon={{ theme: "surface", svgElement: TeddyBearIcon }}
  badge={{ theme: "subtle", label: "2 av 3" }}
  linkIcon
/>;
`})}),`
`,e.jsx(n.h2,{id:"using-icons-or-avatars",children:"Using icons or avatars"}),`
`,e.jsxs(n.p,{children:["Add an icon using the ",e.jsx(n.code,{children:"icon"})," prop. Icons can be references by name or using IconProps, making it possible to add an optional ",e.jsx(n.code,{children:"color"})," and ",e.jsx(n.code,{children:"theme"}),"."]}),`
`,e.jsx(o,{of:h}),`
`,e.jsxs(n.p,{children:["Add an avatar using the ",e.jsx(n.code,{children:"avatar"})," prop."]}),`
`,e.jsx(o,{of:m}),`
`,e.jsxs(n.p,{children:["Add an avatar group using the ",e.jsx(n.code,{children:"avatarGroup"})," prop."]}),`
`,e.jsx(o,{of:x}),`
`,e.jsxs(n.p,{children:["If you need a custom icon you can override it by adding your own component as ",e.jsx(n.code,{children:"icon"}),":"]}),`
`,e.jsx(o,{of:j}),`
`,e.jsx(n.h2,{id:"using-labels",children:"Using labels"}),`
`,e.jsxs(n.p,{children:["By default labels are built up of a ",e.jsx(n.code,{children:"badge"})," and an optional ",e.jsx(n.code,{children:"description"}),". You can override both using the ",e.jsx(n.code,{children:"label"})," prop:"]}),`
`,e.jsx(o,{of:u}),`
`,e.jsx(n.h2,{id:"collapsibleexpanded",children:"Collapsible/expanded"}),`
`,e.jsxs(n.p,{children:["Make items collapsible by adding the ",e.jsx(n.code,{children:"collapsible"})," prop. Adding the ",e.jsx(n.code,{children:"expanded"})," prop will expose the ",e.jsx(n.code,{children:"children"})," of the list item."]}),`
`,e.jsx(o,{of:g}),`
`,e.jsx(n.h2,{id:"arrow-and-badges",children:"Arrow and badges"}),`
`,e.jsxs(n.p,{children:["Use the ",e.jsx(n.code,{children:"linkIcon"})," prop to indicate to the user that your item is a link. The ",e.jsx(n.code,{children:"badge"})," prop is also useful for informing the user of what to expect when interacting with the item. For example if the item is collapsable."]}),`
`,e.jsx(o,{of:b}),`
`,e.jsxs(n.p,{children:["Badge can be replaced with your own component unsing the ",e.jsx(n.code,{children:"badge"})," prop:"]}),`
`,e.jsx(o,{of:f}),`
`,e.jsx(n.h2,{id:"loading-state",children:"Loading state"}),`
`,e.jsxs(n.p,{children:["Add the ",e.jsx(n.code,{children:"loading"})," prop to represent that a list item is loading ."]}),`
`,e.jsx(o,{of:v}),`
`,e.jsx(n.h2,{id:"custom-controls",children:"Custom controls"}),`
`,e.jsxs(n.p,{children:["Add custom controls using the ",e.jsx(n.code,{children:"controls"})," prop."]}),`
`,e.jsx(o,{of:y}),`
`,e.jsx(n.p,{children:"When adding controls, list item interaction is split from controls and default badges are moved next to the label."}),`
`,e.jsx(n.h2,{id:"selectable",children:"Selectable"}),`
`,e.jsxs(n.p,{children:["Make items selectable by using the ",e.jsx(n.code,{children:"select"})," prop. Add ",e.jsx(n.code,{children:"selected"})," to select the whole element."]}),`
`,e.jsx(o,{of:I}),`
`,e.jsx(n.h2,{id:"props",children:"Props"}),`
`,e.jsx(t,{}),`
`,e.jsx(l,{of:w})]})}s(r,"_createMdxContent");function xe(i={}){const{wrapper:n}={...a(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(r,{...i})}):r(i)}s(xe,"MDXContent");export{xe as default};
