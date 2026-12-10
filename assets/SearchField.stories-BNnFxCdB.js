var A=Object.defineProperty;var a=(t,e)=>A(t,"name",{value:e,configurable:!0});import{ab as o,a8 as i}from"./iframe-DVBLGhVg.js";import{S as b}from"./SearchField-dBcogpKr.js";import{Q as f}from"./QueryLabel-MvBBu9KQ.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CuAP_JV3.js";import"./MenuListItem-Bwr8fGhS.js";import"./MenuListDivider-CUktSJI9.js";import"./MenuItem-DDukmFaA.js";import"./CheckboxUncheckedIcon-DYkBJe5J.js";import"./RadioUncheckedIcon-DDrMsK2Y.js";import"./ItemMedia-DxVxd9HS.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./ItemLabel-BBf_cMg6.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ItemControls-1-bXc3d7.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./ChevronRight-BT-5UNSI.js";import"./FieldBase-oBa-b773.js";import"./Typography-CtIZlnsm.js";import"./Field-DyMYvhMQ.js";import"./Label-87-EbtfX.js";import"./Input-B8Ap1BuG.js";import"./useMenu-SbZoRi0y.js";import"./InformationSquare-hjlxqx6M.js";import"./Plus-DNNnSv8I.js";const{expect:l,userEvent:q,waitFor:x,within:L}=__STORYBOOK_MODULE_TEST__,le={title:"Forms/SearchField",component:b,tags:["autodocs"],parameters:{},args:{name:"search",placeholder:"Søk"}},v={args:{placeholder:"Søk"}},y={args:{label:"Search",hideLabel:!0,placeholder:"Søk"}},h={args:{placeholder:"Søk",value:"Test",onClear:a(()=>{console.log("Clear")},"onClear")}},d=a(t=>{const[e,r]=o.useState("");function n(c,w){const[I,k]=o.useState(c);return o.useEffect(()=>{const C=setTimeout(()=>{k(c)},w);return()=>{clearTimeout(C)}},[c,w]),I}a(n,"useDebounce");const s=n(e,500),S=e!==s;return o.useEffect(()=>{s&&console.log("Triggering API search for:",s)},[s]),i.jsx(b,{...t,loading:S,value:e,onChange:a(c=>r(c.target.value),"onChange"),onClear:a(()=>r(""),"onClear")})},"DebouncedQuery"),m=a(t=>{const[e,r]=o.useState("");return i.jsx(b,{...t,value:e,onChange:a(n=>r(n.target.value),"onChange"),onClear:a(()=>r(""),"onClear")})},"Controlled"),g=a(t=>{const[e,r]=o.useState("");return i.jsx(b,{...t,collapsible:!0,value:e,onChange:a(n=>r(n.target.value),"onChange"),onClear:a(()=>r(""),"onClear")})},"Collapsible"),u=a(t=>{const[e,r]=o.useState(""),n={open:e.length>=1,onClose:a(()=>{console.log("Close")},"onClose"),groups:{1:{title:""},2:{title:"Lagrede søk"}},items:[{groupId:"1",title:"Nytt søk",label:i.jsx(f,{params:[{type:"search",value:e,label:e}]}),linkIcon:!0},{groupId:"1",title:"Nytt søk + filter",label:i.jsx(f,{params:[{type:"search",value:e,label:e},{type:"filter",value:"Test",label:"2 filter"}]}),linkIcon:!0},{groupId:"2",title:"Lagret søk 1",label:i.jsx(f,{params:[{type:"search",value:e,label:"Skattemelding"},{type:"filter",value:"Test",label:"2 filter"}]}),linkIcon:!0},{groupId:"2",title:"Lagret søk 2",label:i.jsx(f,{params:[{type:"filter",value:"Test",label:"Skatteetaten"}]}),linkIcon:!0}]};return i.jsx(b,{...t,value:e,onChange:a(s=>r(s.target.value),"onChange"),onClear:a(()=>r(""),"onClear"),menu:n})},"Autocomplete"),p={parameters:{screenshot:{skip:!0}},render:a(t=>i.jsx(u,{...t,id:"linked-search"}),"render"),play:a(async({canvasElement:t})=>{const e=L(t),r=t.ownerDocument,n=e.getByRole("combobox");l(n).toHaveAttribute("aria-expanded","false"),l(n).not.toHaveAttribute("aria-controls"),await q.type(n,"s"),await x(()=>l(n).toHaveAttribute("aria-expanded","true"));const s=r.getElementById(n.getAttribute("aria-controls")??"");l(s).toHaveAttribute("role","listbox"),l(s).toBe(e.getByRole("listbox")),l(s).toHaveAccessibleName("Forslag"),await q.keyboard("{ArrowDown}"),await x(()=>l(n.getAttribute("aria-activedescendant")).toBeTruthy());const T=r.getElementById(n.getAttribute("aria-activedescendant")??"");l(T).toHaveAttribute("role","option"),l(s?.contains(T??null)).toBe(!0),await q.keyboard("{Escape}"),await x(()=>l(n).toHaveAttribute("aria-expanded","false"))},"play")};d.__docgenInfo={description:"",methods:[],displayName:"DebouncedQuery",props:{inputSize:{required:!1,tsType:{name:"DsInputProps['size']",raw:"DsInputProps['size']"},description:"Width of input in count of characters"},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Change size of input, according to predefined field sizes"},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""},className:{required:!1,tsType:{name:"string"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},value:{required:!1,tsType:{name:"intersection['value']",raw:"InputProps['value']"},description:""},label:{required:!1,tsType:{name:"intersection['label']",raw:"FieldBaseProps['label']"},description:""},hideLabel:{required:!1,tsType:{name:"boolean"},description:""},clearButtonAltText:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},loadingLabel:{required:!1,tsType:{name:"string"},description:""},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},menu:{required:!1,tsType:{name:"SearchFieldMenuProps"},description:""}}};m.__docgenInfo={description:"",methods:[],displayName:"Controlled",props:{inputSize:{required:!1,tsType:{name:"DsInputProps['size']",raw:"DsInputProps['size']"},description:"Width of input in count of characters"},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Change size of input, according to predefined field sizes"},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""},className:{required:!1,tsType:{name:"string"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},value:{required:!1,tsType:{name:"intersection['value']",raw:"InputProps['value']"},description:""},label:{required:!1,tsType:{name:"intersection['label']",raw:"FieldBaseProps['label']"},description:""},hideLabel:{required:!1,tsType:{name:"boolean"},description:""},clearButtonAltText:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},loadingLabel:{required:!1,tsType:{name:"string"},description:""},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},menu:{required:!1,tsType:{name:"SearchFieldMenuProps"},description:""}}};g.__docgenInfo={description:"",methods:[],displayName:"Collapsible",props:{inputSize:{required:!1,tsType:{name:"DsInputProps['size']",raw:"DsInputProps['size']"},description:"Width of input in count of characters"},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Change size of input, according to predefined field sizes"},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""},className:{required:!1,tsType:{name:"string"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},value:{required:!1,tsType:{name:"intersection['value']",raw:"InputProps['value']"},description:""},label:{required:!1,tsType:{name:"intersection['label']",raw:"FieldBaseProps['label']"},description:""},hideLabel:{required:!1,tsType:{name:"boolean"},description:""},clearButtonAltText:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},loadingLabel:{required:!1,tsType:{name:"string"},description:""},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},menu:{required:!1,tsType:{name:"SearchFieldMenuProps"},description:""}}};u.__docgenInfo={description:"",methods:[],displayName:"Autocomplete",props:{inputSize:{required:!1,tsType:{name:"DsInputProps['size']",raw:"DsInputProps['size']"},description:"Width of input in count of characters"},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Change size of input, according to predefined field sizes"},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""},className:{required:!1,tsType:{name:"string"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},value:{required:!1,tsType:{name:"intersection['value']",raw:"InputProps['value']"},description:""},label:{required:!1,tsType:{name:"intersection['label']",raw:"FieldBaseProps['label']"},description:""},hideLabel:{required:!1,tsType:{name:"boolean"},description:""},clearButtonAltText:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},loadingLabel:{required:!1,tsType:{name:"string"},description:""},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},menu:{required:!1,tsType:{name:"SearchFieldMenuProps"},description:""}}};const ie=["Default","HiddenLabel","ClearButton","DebouncedQuery","Controlled","Collapsible","Autocomplete","AutocompleteIsLinked"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Søk'
  }
}`,...v.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Search',
    hideLabel: true,
    placeholder: 'Søk'
  }
}`,...y.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Søk',
    value: 'Test',
    onClear: () => {
      console.log('Clear');
    }
  }
}`,...h.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
  const [q, setQ] = useState('');
  function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);
    useEffect(() => {
      // Set a timer to update the value after the delay
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      // If the value changes (user types again), clear the previous timer
      return () => {
        clearTimeout(handler);
      };
    }, [value, delay]);
    return debouncedValue;
  }

  // Use the hook with a 500ms delay
  const debouncedQuery = useDebounce(q, 500);

  // We are "loading" if the current text hasn't caught up to the debounced text
  // OR if an actual API call is in progress (args.loading)
  const isTyping = q !== debouncedQuery;
  const loading = isTyping;
  useEffect(() => {
    if (debouncedQuery) {
      console.log('Triggering API search for:', debouncedQuery);
      // Perform your fetch/search logic here
    }
  }, [debouncedQuery]);
  return <SearchField {...args} loading={loading} value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} />;
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
  const [q, setQ] = useState('');
  return <SearchField {...args} value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} />;
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
  const [q, setQ] = useState('');
  return <SearchField {...args} collapsible value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} />;
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
  const [q, setQ] = useState('');
  const menu = {
    open: q.length >= 1,
    onClose: () => {
      console.log('Close');
    },
    groups: {
      '1': {
        title: ''
      },
      '2': {
        title: 'Lagrede søk'
      }
    },
    items: [{
      groupId: '1',
      title: 'Nytt søk',
      label: <QueryLabel params={[{
        type: 'search',
        value: q,
        label: q
      }]} />,
      linkIcon: true
    }, {
      groupId: '1',
      title: 'Nytt søk + filter',
      label: <QueryLabel params={[{
        type: 'search',
        value: q,
        label: q
      }, {
        type: 'filter',
        value: 'Test',
        label: '2 filter'
      }]} />,
      linkIcon: true
    }, {
      groupId: '2',
      title: 'Lagret søk 1',
      label: <QueryLabel params={[{
        type: 'search',
        value: q,
        label: 'Skattemelding'
      }, {
        type: 'filter',
        value: 'Test',
        label: '2 filter'
      }]} />,
      linkIcon: true
    }, {
      groupId: '2',
      title: 'Lagret søk 2',
      label: <QueryLabel params={[{
        type: 'filter',
        value: 'Test',
        label: 'Skatteetaten'
      }]} />,
      linkIcon: true
    }]
  };
  return <SearchField {...args} value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} menu={menu} />;
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: (args: SearchFieldProps) => <Autocomplete {...args} id="linked-search" />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const combobox = canvas.getByRole('combobox');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).not.toHaveAttribute('aria-controls');
    await userEvent.type(combobox, 's');
    await waitFor(() => expect(combobox).toHaveAttribute('aria-expanded', 'true'));
    const listbox = doc.getElementById(combobox.getAttribute('aria-controls') ?? '');
    expect(listbox).toHaveAttribute('role', 'listbox');
    expect(listbox).toBe(canvas.getByRole('listbox'));
    expect(listbox).toHaveAccessibleName('Forslag');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(combobox.getAttribute('aria-activedescendant')).toBeTruthy());
    const active = doc.getElementById(combobox.getAttribute('aria-activedescendant') ?? '');
    expect(active).toHaveAttribute('role', 'option');
    expect(listbox?.contains(active ?? null)).toBe(true);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(combobox).toHaveAttribute('aria-expanded', 'false'));
  }
}`,...p.parameters?.docs?.source},description:{story:"The field controls the list of suggestions, which has a name also when the app gives none.",...p.parameters?.docs?.description}}};export{u as Autocomplete,p as AutocompleteIsLinked,h as ClearButton,g as Collapsible,m as Controlled,d as DebouncedQuery,v as Default,y as HiddenLabel,ie as __namedExportsOrder,le as default};
