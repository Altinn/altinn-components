var c=Object.defineProperty;var s=(e,a)=>c(e,"name",{value:a,configurable:!0});import{a8 as t,ab as u}from"./iframe-DVBLGhVg.js";import{S as i}from"./TeddyBear-CGGTdz8o.js";import{L as n}from"./ListItem-DMOfbwus.js";import{L as m}from"./List-BLcPSVwq.js";import"./preload-helper-Cc2_yIPf.js";import"./Input-B8Ap1BuG.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ChevronUp-Ic43CuOE.js";import"./ChevronDown-CyfTuFae.js";import"./ChevronRight-BT-5UNSI.js";import"./Flex-CfIMh9Fh.js";const f=["default","subtle","tinted"],p=["xs","sm","md","lg","xl"],M={title:"List/Specimens",component:n,parameters:{},args:{id:"id",title:"Title",description:"Description"}},r=s(e=>t.jsx(m,{children:f.map(a=>t.jsx(u.Fragment,{children:t.jsx(n,{...e,icon:i,variant:a,label:a,linkIcon:!0})},a))}),"Variant"),l=s(({variant:e="default",...a})=>t.jsxs(m,{children:[t.jsx(n,{...a,icon:i,variant:e,label:e,linkIcon:!0}),t.jsx(n,{...a,icon:{theme:"tinted",svgElement:i},variant:e,title:e,description:"icon as iconProps",linkIcon:!0}),t.jsx(n,{...a,icon:{name:"Alfa",type:"company"},variant:e,title:e,description:"icon as avatarProps",linkIcon:!0}),t.jsx(n,{...a,icon:{items:[{name:"Alfa"},{name:"Beta"},{name:"Charlie"}]},variant:e,title:e,description:"icon as avatarGroupProps",linkIcon:!0}),t.jsx(n,{...a,icon:i,variant:e,title:e,description:"shadow:none",shadow:"none",linkIcon:!0}),t.jsx(n,{...a,icon:i,variant:e,title:e,description:"shadow:none, border:solid",shadow:"none",border:"solid",linkIcon:!0}),t.jsx(n,{...a,icon:i,variant:e,title:e,description:"shadow:none, border:dotted",shadow:"none",border:"dotted",linkIcon:!0})]}),"Options"),o=s(e=>t.jsx(m,{children:p.map(a=>t.jsx(u.Fragment,{children:t.jsx(n,{...e,label:a,icon:i,size:a,linkIcon:!0})},a))}),"Size"),d=s(e=>t.jsx(m,{children:p.map(a=>t.jsx("li",{children:t.jsx(r,{...e,size:a})},a))}),"VariantSize");r.__docgenInfo={description:"",methods:[],displayName:"Variant",props:{ref:{required:!1,tsType:{name:"ReactRef",raw:"React.Ref<HTMLElement>",elements:[{name:"HTMLElement"}]},description:""},interactive:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is interactive and has a hover state."},as:{required:!1,tsType:{name:"ElementType"},description:"The element type to render as."},tabIndex:{required:!1,tsType:{name:"number"},description:"The tab index of the list item."},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:"The color of the list item."},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'subtle' | 'tinted' | string",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'subtle'"},{name:"literal",value:"'tinted'"},{name:"string"}]},description:"The variant of the list item."},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"The size of the list item."},shadow:{required:!1,tsType:{name:"union",raw:"'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Shadow size."},border:{required:!1,tsType:{name:"union",raw:"'none' | 'solid' | 'dotted'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'solid'"},{name:"literal",value:"'dotted'"}]},description:"Border style."},className:{required:!1,tsType:{name:"string"},description:"Additional class names for the list item."},loading:{required:!1,tsType:{name:"boolean"},description:"If true, the list item shows a loading state."},disabled:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is disabled."},hidden:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is hidden."},active:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is active."},selected:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is selected."},expanded:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is expanded."},onMouseEnter:{required:!1,tsType:{name:"HTMLProps['onMouseEnter']",raw:"HTMLProps<HTMLDivElement>['onMouseEnter']"},description:"Mouse enter event handler."},children:{required:!1,tsType:{name:"ReactNode"},description:"The children elements of the list item."},id:{required:!1,tsType:{name:"string"},description:"Id of list item."},href:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onKeyPress:{required:!1,tsType:{name:"KeyboardEventHandler"},description:""},ariaLabel:{required:!1,tsType:{name:"ListItemHeaderProps['ariaLabel']",raw:"ListItemHeaderProps['ariaLabel']"},description:"Used as decerning text for the ListItem without title, defaults to title"},collapsible:{required:!1,tsType:{name:"boolean"},description:"Collapsible item"},ariaControlsId:{required:!1,tsType:{name:"string"},description:""},highlightWords:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"Highlight words, ie. search terms"},select:{required:!1,tsType:{name:"Omit",elements:[{name:"intersection",raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
} & Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`,elements:[{name:"signature",type:"object",raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
}`,signature:{properties:[{key:"inputSize",value:{name:"DsInputProps['size']",raw:"DsInputProps['size']",required:!1},description:"Width of input in count of characters"},{key:"size",value:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}],required:!1},description:"Change size of input, according to predefined field sizes"},{key:"color",value:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}],required:!1}},{key:"ref",value:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>",required:!1}}]}},{name:"Omit",elements:[{name:"DsInputProps"},{name:"union",raw:"'data-size' | 'data-color' | 'size'",elements:[{name:"literal",value:"'data-size'"},{name:"literal",value:"'data-color'"},{name:"literal",value:"'size'"}]}],raw:"Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>"}]},{name:"literal",value:"'size'"}],raw:"Omit<InputProps, 'size'>"},description:"Select controls"},linkIcon:{required:!1,tsType:{name:"ListItemHeaderProps['linkIcon']",raw:"ListItemHeaderProps['linkIcon']"},description:"Whether to display the item with a link icon"},title:{required:!1,tsType:{name:"ListItemHeaderProps['title']",raw:"ListItemHeaderProps['title']"},description:"Title"},description:{required:!1,tsType:{name:"ListItemHeaderProps['description']",raw:"ListItemHeaderProps['description']"},description:"Description"},icon:{required:!1,tsType:{name:"ListItemHeaderProps['icon']",raw:"ListItemHeaderProps['icon']"},description:"List item icon"},badge:{required:!1,tsType:{name:"ListItemHeaderProps['badge']",raw:"ListItemHeaderProps['badge']"},description:"Optional badge"},controls:{required:!1,tsType:{name:"ReactNode"},description:"Custom controls"},label:{required:!1,tsType:{name:"union",raw:"ReactNode | (() => ReactElement)",elements:[{name:"ReactNode"},{name:"unknown"}]},description:"Custom label"},containerAs:{required:!1,tsType:{name:"ListItemBaseProps['as']",raw:"ListItemBaseProps['as']"},description:"Element type for the container (overrides 'as' for container only)"}}};l.__docgenInfo={description:"",methods:[],displayName:"Options",props:{ref:{required:!1,tsType:{name:"ReactRef",raw:"React.Ref<HTMLElement>",elements:[{name:"HTMLElement"}]},description:""},interactive:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is interactive and has a hover state."},as:{required:!1,tsType:{name:"ElementType"},description:"The element type to render as."},tabIndex:{required:!1,tsType:{name:"number"},description:"The tab index of the list item."},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:"The color of the list item."},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'subtle' | 'tinted' | string",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'subtle'"},{name:"literal",value:"'tinted'"},{name:"string"}]},description:"The variant of the list item.",defaultValue:{value:"'default'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"The size of the list item."},shadow:{required:!1,tsType:{name:"union",raw:"'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Shadow size."},border:{required:!1,tsType:{name:"union",raw:"'none' | 'solid' | 'dotted'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'solid'"},{name:"literal",value:"'dotted'"}]},description:"Border style."},className:{required:!1,tsType:{name:"string"},description:"Additional class names for the list item."},loading:{required:!1,tsType:{name:"boolean"},description:"If true, the list item shows a loading state."},disabled:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is disabled."},hidden:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is hidden."},active:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is active."},selected:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is selected."},expanded:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is expanded."},onMouseEnter:{required:!1,tsType:{name:"HTMLProps['onMouseEnter']",raw:"HTMLProps<HTMLDivElement>['onMouseEnter']"},description:"Mouse enter event handler."},children:{required:!1,tsType:{name:"ReactNode"},description:"The children elements of the list item."},id:{required:!1,tsType:{name:"string"},description:"Id of list item."},href:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onKeyPress:{required:!1,tsType:{name:"KeyboardEventHandler"},description:""},ariaLabel:{required:!1,tsType:{name:"ListItemHeaderProps['ariaLabel']",raw:"ListItemHeaderProps['ariaLabel']"},description:"Used as decerning text for the ListItem without title, defaults to title"},collapsible:{required:!1,tsType:{name:"boolean"},description:"Collapsible item"},ariaControlsId:{required:!1,tsType:{name:"string"},description:""},highlightWords:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"Highlight words, ie. search terms"},select:{required:!1,tsType:{name:"Omit",elements:[{name:"intersection",raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
} & Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`,elements:[{name:"signature",type:"object",raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
}`,signature:{properties:[{key:"inputSize",value:{name:"DsInputProps['size']",raw:"DsInputProps['size']",required:!1},description:"Width of input in count of characters"},{key:"size",value:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}],required:!1},description:"Change size of input, according to predefined field sizes"},{key:"color",value:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}],required:!1}},{key:"ref",value:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>",required:!1}}]}},{name:"Omit",elements:[{name:"DsInputProps"},{name:"union",raw:"'data-size' | 'data-color' | 'size'",elements:[{name:"literal",value:"'data-size'"},{name:"literal",value:"'data-color'"},{name:"literal",value:"'size'"}]}],raw:"Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>"}]},{name:"literal",value:"'size'"}],raw:"Omit<InputProps, 'size'>"},description:"Select controls"},linkIcon:{required:!1,tsType:{name:"ListItemHeaderProps['linkIcon']",raw:"ListItemHeaderProps['linkIcon']"},description:"Whether to display the item with a link icon"},title:{required:!1,tsType:{name:"ListItemHeaderProps['title']",raw:"ListItemHeaderProps['title']"},description:"Title"},description:{required:!1,tsType:{name:"ListItemHeaderProps['description']",raw:"ListItemHeaderProps['description']"},description:"Description"},icon:{required:!1,tsType:{name:"ListItemHeaderProps['icon']",raw:"ListItemHeaderProps['icon']"},description:"List item icon"},badge:{required:!1,tsType:{name:"ListItemHeaderProps['badge']",raw:"ListItemHeaderProps['badge']"},description:"Optional badge"},controls:{required:!1,tsType:{name:"ReactNode"},description:"Custom controls"},label:{required:!1,tsType:{name:"union",raw:"ReactNode | (() => ReactElement)",elements:[{name:"ReactNode"},{name:"unknown"}]},description:"Custom label"},containerAs:{required:!1,tsType:{name:"ListItemBaseProps['as']",raw:"ListItemBaseProps['as']"},description:"Element type for the container (overrides 'as' for container only)"}}};o.__docgenInfo={description:"",methods:[],displayName:"Size",props:{ref:{required:!1,tsType:{name:"ReactRef",raw:"React.Ref<HTMLElement>",elements:[{name:"HTMLElement"}]},description:""},interactive:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is interactive and has a hover state."},as:{required:!1,tsType:{name:"ElementType"},description:"The element type to render as."},tabIndex:{required:!1,tsType:{name:"number"},description:"The tab index of the list item."},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:"The color of the list item."},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'subtle' | 'tinted' | string",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'subtle'"},{name:"literal",value:"'tinted'"},{name:"string"}]},description:"The variant of the list item."},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"The size of the list item."},shadow:{required:!1,tsType:{name:"union",raw:"'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Shadow size."},border:{required:!1,tsType:{name:"union",raw:"'none' | 'solid' | 'dotted'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'solid'"},{name:"literal",value:"'dotted'"}]},description:"Border style."},className:{required:!1,tsType:{name:"string"},description:"Additional class names for the list item."},loading:{required:!1,tsType:{name:"boolean"},description:"If true, the list item shows a loading state."},disabled:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is disabled."},hidden:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is hidden."},active:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is active."},selected:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is selected."},expanded:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is expanded."},onMouseEnter:{required:!1,tsType:{name:"HTMLProps['onMouseEnter']",raw:"HTMLProps<HTMLDivElement>['onMouseEnter']"},description:"Mouse enter event handler."},children:{required:!1,tsType:{name:"ReactNode"},description:"The children elements of the list item."},id:{required:!1,tsType:{name:"string"},description:"Id of list item."},href:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onKeyPress:{required:!1,tsType:{name:"KeyboardEventHandler"},description:""},ariaLabel:{required:!1,tsType:{name:"ListItemHeaderProps['ariaLabel']",raw:"ListItemHeaderProps['ariaLabel']"},description:"Used as decerning text for the ListItem without title, defaults to title"},collapsible:{required:!1,tsType:{name:"boolean"},description:"Collapsible item"},ariaControlsId:{required:!1,tsType:{name:"string"},description:""},highlightWords:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"Highlight words, ie. search terms"},select:{required:!1,tsType:{name:"Omit",elements:[{name:"intersection",raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
} & Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`,elements:[{name:"signature",type:"object",raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
}`,signature:{properties:[{key:"inputSize",value:{name:"DsInputProps['size']",raw:"DsInputProps['size']",required:!1},description:"Width of input in count of characters"},{key:"size",value:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}],required:!1},description:"Change size of input, according to predefined field sizes"},{key:"color",value:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}],required:!1}},{key:"ref",value:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>",required:!1}}]}},{name:"Omit",elements:[{name:"DsInputProps"},{name:"union",raw:"'data-size' | 'data-color' | 'size'",elements:[{name:"literal",value:"'data-size'"},{name:"literal",value:"'data-color'"},{name:"literal",value:"'size'"}]}],raw:"Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>"}]},{name:"literal",value:"'size'"}],raw:"Omit<InputProps, 'size'>"},description:"Select controls"},linkIcon:{required:!1,tsType:{name:"ListItemHeaderProps['linkIcon']",raw:"ListItemHeaderProps['linkIcon']"},description:"Whether to display the item with a link icon"},title:{required:!1,tsType:{name:"ListItemHeaderProps['title']",raw:"ListItemHeaderProps['title']"},description:"Title"},description:{required:!1,tsType:{name:"ListItemHeaderProps['description']",raw:"ListItemHeaderProps['description']"},description:"Description"},icon:{required:!1,tsType:{name:"ListItemHeaderProps['icon']",raw:"ListItemHeaderProps['icon']"},description:"List item icon"},badge:{required:!1,tsType:{name:"ListItemHeaderProps['badge']",raw:"ListItemHeaderProps['badge']"},description:"Optional badge"},controls:{required:!1,tsType:{name:"ReactNode"},description:"Custom controls"},label:{required:!1,tsType:{name:"union",raw:"ReactNode | (() => ReactElement)",elements:[{name:"ReactNode"},{name:"unknown"}]},description:"Custom label"},containerAs:{required:!1,tsType:{name:"ListItemBaseProps['as']",raw:"ListItemBaseProps['as']"},description:"Element type for the container (overrides 'as' for container only)"}}};d.__docgenInfo={description:"",methods:[],displayName:"VariantSize",props:{ref:{required:!1,tsType:{name:"ReactRef",raw:"React.Ref<HTMLElement>",elements:[{name:"HTMLElement"}]},description:""},interactive:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is interactive and has a hover state."},as:{required:!1,tsType:{name:"ElementType"},description:"The element type to render as."},tabIndex:{required:!1,tsType:{name:"number"},description:"The tab index of the list item."},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:"The color of the list item."},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'subtle' | 'tinted' | string",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'subtle'"},{name:"literal",value:"'tinted'"},{name:"string"}]},description:"The variant of the list item."},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"The size of the list item."},shadow:{required:!1,tsType:{name:"union",raw:"'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Shadow size."},border:{required:!1,tsType:{name:"union",raw:"'none' | 'solid' | 'dotted'",elements:[{name:"literal",value:"'none'"},{name:"literal",value:"'solid'"},{name:"literal",value:"'dotted'"}]},description:"Border style."},className:{required:!1,tsType:{name:"string"},description:"Additional class names for the list item."},loading:{required:!1,tsType:{name:"boolean"},description:"If true, the list item shows a loading state."},disabled:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is disabled."},hidden:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is hidden."},active:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is active."},selected:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is selected."},expanded:{required:!1,tsType:{name:"boolean"},description:"If true, the list item is expanded."},onMouseEnter:{required:!1,tsType:{name:"HTMLProps['onMouseEnter']",raw:"HTMLProps<HTMLDivElement>['onMouseEnter']"},description:"Mouse enter event handler."},children:{required:!1,tsType:{name:"ReactNode"},description:"The children elements of the list item."},id:{required:!1,tsType:{name:"string"},description:"Id of list item."},href:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onKeyPress:{required:!1,tsType:{name:"KeyboardEventHandler"},description:""},ariaLabel:{required:!1,tsType:{name:"ListItemHeaderProps['ariaLabel']",raw:"ListItemHeaderProps['ariaLabel']"},description:"Used as decerning text for the ListItem without title, defaults to title"},collapsible:{required:!1,tsType:{name:"boolean"},description:"Collapsible item"},ariaControlsId:{required:!1,tsType:{name:"string"},description:""},highlightWords:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"Highlight words, ie. search terms"},select:{required:!1,tsType:{name:"Omit",elements:[{name:"intersection",raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
} & Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>`,elements:[{name:"signature",type:"object",raw:`{
  /** Width of input in count of characters */
  inputSize?: DsInputProps['size'];
  /** Change size of input, according to predefined field sizes */
  size?: FieldSize;
  color?: FieldColor;
  ref?: Ref<HTMLInputElement>;
}`,signature:{properties:[{key:"inputSize",value:{name:"DsInputProps['size']",raw:"DsInputProps['size']",required:!1},description:"Width of input in count of characters"},{key:"size",value:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}],required:!1},description:"Change size of input, according to predefined field sizes"},{key:"color",value:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}],required:!1}},{key:"ref",value:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>",required:!1}}]}},{name:"Omit",elements:[{name:"DsInputProps"},{name:"union",raw:"'data-size' | 'data-color' | 'size'",elements:[{name:"literal",value:"'data-size'"},{name:"literal",value:"'data-color'"},{name:"literal",value:"'size'"}]}],raw:"Omit<DsInputProps, 'data-size' | 'data-color' | 'size'>"}]},{name:"literal",value:"'size'"}],raw:"Omit<InputProps, 'size'>"},description:"Select controls"},linkIcon:{required:!1,tsType:{name:"ListItemHeaderProps['linkIcon']",raw:"ListItemHeaderProps['linkIcon']"},description:"Whether to display the item with a link icon"},title:{required:!1,tsType:{name:"ListItemHeaderProps['title']",raw:"ListItemHeaderProps['title']"},description:"Title"},description:{required:!1,tsType:{name:"ListItemHeaderProps['description']",raw:"ListItemHeaderProps['description']"},description:"Description"},icon:{required:!1,tsType:{name:"ListItemHeaderProps['icon']",raw:"ListItemHeaderProps['icon']"},description:"List item icon"},badge:{required:!1,tsType:{name:"ListItemHeaderProps['badge']",raw:"ListItemHeaderProps['badge']"},description:"Optional badge"},controls:{required:!1,tsType:{name:"ReactNode"},description:"Custom controls"},label:{required:!1,tsType:{name:"union",raw:"ReactNode | (() => ReactElement)",elements:[{name:"ReactNode"},{name:"unknown"}]},description:"Custom label"},containerAs:{required:!1,tsType:{name:"ListItemBaseProps['as']",raw:"ListItemBaseProps['as']"},description:"Element type for the container (overrides 'as' for container only)"}}};const C=["Variant","Options","Size","VariantSize"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(args: ListItemProps) => {
  return <List>
      {variants.map(variant => {
      return <Fragment key={variant}>
            <ListItem {...args} icon={TeddyBearIcon} variant={variant} label={variant} linkIcon />
          </Fragment>;
    })}
    </List>;
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`({
  variant = 'default',
  ...args
}: ListItemProps) => {
  return <List>
      <ListItem {...args} icon={TeddyBearIcon} variant={variant} label={variant} linkIcon />
      <ListItem {...args} icon={{
      theme: 'tinted',
      svgElement: TeddyBearIcon
    }} variant={variant} title={variant} description="icon as iconProps" linkIcon />
      <ListItem {...args} icon={{
      name: 'Alfa',
      type: 'company'
    }} variant={variant} title={variant} description="icon as avatarProps" linkIcon />
      <ListItem {...args} icon={{
      items: [{
        name: 'Alfa'
      }, {
        name: 'Beta'
      }, {
        name: 'Charlie'
      }]
    }} variant={variant} title={variant} description="icon as avatarGroupProps" linkIcon />
      <ListItem {...args} icon={TeddyBearIcon} variant={variant} title={variant} description="shadow:none" shadow="none" linkIcon />
      <ListItem {...args} icon={TeddyBearIcon} variant={variant} title={variant} description="shadow:none, border:solid" shadow="none" border="solid" linkIcon />
      <ListItem {...args} icon={TeddyBearIcon} variant={variant} title={variant} description="shadow:none, border:dotted" shadow="none" border="dotted" linkIcon />
    </List>;
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(args: ListItemProps) => {
  return <List>
      {sizes.map(size => {
      return <Fragment key={size}>
            <ListItem {...args} label={size} icon={TeddyBearIcon} size={size} linkIcon />
          </Fragment>;
    })}
    </List>;
}`,...o.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: ListItemProps) => {
  return <List>
      {sizes.map(size => {
      return <li key={size}>
            <Variant {...args} size={size} />
          </li>;
    })}
    </List>;
}`,...d.parameters?.docs?.source}}};export{l as Options,o as Size,r as Variant,d as VariantSize,C as __namedExportsOrder,M as default};
