var F=Object.defineProperty;var t=(r,e)=>F(r,"name",{value:e,configurable:!0});import{ab as c,a8 as l}from"./iframe-CKI-OX2s.js";import{S as d}from"./SearchField-BFppGNn9.js";import{Q as m}from"./QueryLabel-DmyamIzw.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CtIKN9j2.js";import"./MenuListItem-BX06yNfe.js";import"./MenuListDivider-Dd6lPlvj.js";import"./MenuItem-DPcZrOXB.js";import"./CheckboxUncheckedIcon-KnZ8oly4.js";import"./RadioUncheckedIcon-CN500Swl.js";import"./ItemMedia-Al-3C92r.js";import"./Avatar-BqTjEelF.js";import"./AvatarGroup-BVfQcsJT.js";import"./ItemLabel-ByTDXDYP.js";import"./Heading-V6MiKGZq.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./ItemControls-DEFzT1Hd.js";import"./Badge-DbM_nK8I.js";import"./Tooltip-D1UOAZhd.js";import"./ChevronRight-DVH7aVaa.js";import"./FieldBase-DyV6g92Z.js";import"./Typography-DRzNNwHe.js";import"./Field-CAtpJ6Dd.js";import"./Label-BjuzHmaO.js";import"./Input-DHbXH0x7.js";import"./useMenu-C910i1Kj.js";import"./InformationSquare-aCo3-Nmq.js";import"./Plus-_j5cjys7.js";const{expect:s,userEvent:f,waitFor:k,within:I}=__STORYBOOK_MODULE_TEST__,se={title:"Forms/SearchField",component:d,tags:["autodocs"],parameters:{},args:{name:"search",placeholder:"Søk"}},b={args:{placeholder:"Søk"}},g={args:{label:"Search",hideLabel:!0,placeholder:"Søk"}},h={args:{placeholder:"Søk",value:"Test",onClear:t(()=>{console.log("Clear")},"onClear")}},v=t(r=>{const[e,n]=c.useState("");function a(i,A){const[Q,T]=c.useState(i);return c.useEffect(()=>{const w=setTimeout(()=>{T(i)},A);return()=>{clearTimeout(w)}},[i,A]),Q}t(a,"useDebounce");const o=a(e,500),C=e!==o;return c.useEffect(()=>{o&&console.log("Triggering API search for:",o)},[o]),l.jsx(d,{...r,loading:C,value:e,onChange:t(i=>n(i.target.value),"onChange"),onClear:t(()=>n(""),"onClear")})},"DebouncedQuery"),x=t(r=>{const[e,n]=c.useState("");return l.jsx(d,{...r,value:e,onChange:t(a=>n(a.target.value),"onChange"),onClear:t(()=>n(""),"onClear")})},"Controlled"),y=t(r=>{const[e,n]=c.useState("");return l.jsx(d,{...r,collapsible:!0,value:e,onChange:t(a=>n(a.target.value),"onChange"),onClear:t(()=>n(""),"onClear")})},"Collapsible"),p=t(r=>{const[e,n]=c.useState(""),a={open:e.length>=1,onClose:t(()=>{console.log("Close")},"onClose"),groups:{1:{title:""},2:{title:"Lagrede søk"}},items:[{groupId:"1",title:"Nytt søk",label:l.jsx(m,{params:[{type:"search",value:e,label:e}]}),linkIcon:!0},{groupId:"1",title:"Nytt søk + filter",label:l.jsx(m,{params:[{type:"search",value:e,label:e},{type:"filter",value:"Test",label:"2 filter"}]}),linkIcon:!0},{groupId:"2",title:"Lagret søk 1",label:l.jsx(m,{params:[{type:"search",value:e,label:"Skattemelding"},{type:"filter",value:"Test",label:"2 filter"}]}),linkIcon:!0},{groupId:"2",title:"Lagret søk 2",label:l.jsx(m,{params:[{type:"filter",value:"Test",label:"Skatteetaten"}]}),linkIcon:!0}]};return l.jsx(d,{...r,value:e,onChange:t(o=>n(o.target.value),"onChange"),onClear:t(()=>n(""),"onClear"),menu:a})},"Autocomplete"),u={parameters:{screenshot:{skip:!0}},render:t(r=>l.jsx(p,{...r,id:"linked-search"}),"render"),play:t(async({canvasElement:r})=>{const e=I(r),n=r.ownerDocument,a=e.getByRole("combobox");s(a).toHaveAttribute("aria-expanded","false"),s(a).not.toHaveAttribute("aria-controls"),await f.type(a,"s"),await k(()=>s(a).toHaveAttribute("aria-expanded","true"));const o=n.getElementById(a.getAttribute("aria-controls")??"");s(o).toHaveAttribute("role","listbox"),s(o).toBe(e.getByRole("listbox")),s(o).toHaveAccessibleName("Forslag"),await f.keyboard("{ArrowDown}"),await k(()=>s(a.getAttribute("aria-activedescendant")).toBeTruthy());const S=n.getElementById(a.getAttribute("aria-activedescendant")??"");s(S).toHaveAttribute("role","option"),s(o?.contains(S??null)).toBe(!0),await f.keyboard("{Escape}"),await k(()=>s(a).toHaveAttribute("aria-expanded","false"))},"play")},le=["Default","HiddenLabel","ClearButton","DebouncedQuery","Controlled","Collapsible","Autocomplete","AutocompleteIsLinked"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Søk'
  }
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Search',
    hideLabel: true,
    placeholder: 'Søk'
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Søk',
    value: 'Test',
    onClear: () => {
      console.log('Clear');
    }
  }
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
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
}`,...v.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
  const [q, setQ] = useState('');
  return <SearchField {...args} value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} />;
}`,...x.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
  const [q, setQ] = useState('');
  return <SearchField {...args} collapsible value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} />;
}`,...y.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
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
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source},description:{story:"The field controls the list of suggestions, which has a name also when the app gives none.",...u.parameters?.docs?.description}}};export{p as Autocomplete,u as AutocompleteIsLinked,h as ClearButton,y as Collapsible,x as Controlled,v as DebouncedQuery,b as Default,g as HiddenLabel,le as __namedExportsOrder,se as default};
