import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,on as n}from"./iframe-DOKdghws.js";import{n as r,t as i}from"./SearchField-D0yVIKL3.js";import{n as a,t as o}from"./QueryLabel-BNTMbOov.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{s=t(),a(),r(),c=n(),{expect:l,userEvent:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Forms/SearchField`,component:i,tags:[`autodocs`],parameters:{},args:{name:`search`,placeholder:`Søk`}},m={args:{placeholder:`Søk`}},h={args:{label:`Search`,hideLabel:!0,placeholder:`Søk`}},g={args:{placeholder:`Søk`,value:`Test`,onClear:()=>{console.log(`Clear`)}}},_=e=>{let[t,n]=(0,s.useState)(``);function r(e,t){let[n,r]=(0,s.useState)(e);return(0,s.useEffect)(()=>{let n=setTimeout(()=>{r(e)},t);return()=>{clearTimeout(n)}},[e,t]),n}let a=r(t,500),o=t!==a;return(0,s.useEffect)(()=>{a&&console.log(`Triggering API search for:`,a)},[a]),(0,c.jsx)(i,{...e,loading:o,value:t,onChange:e=>n(e.target.value),onClear:()=>n(``)})},v=e=>{let[t,n]=(0,s.useState)(``);return(0,c.jsx)(i,{...e,value:t,onChange:e=>n(e.target.value),onClear:()=>n(``)})},y=e=>{let[t,n]=(0,s.useState)(``);return(0,c.jsx)(i,{...e,collapsible:!0,value:t,onChange:e=>n(e.target.value),onClear:()=>n(``)})},b=e=>{let[t,n]=(0,s.useState)(``),r={open:t.length>=1,onClose:()=>{console.log(`Close`)},groups:{1:{title:``},2:{title:`Lagrede søk`}},items:[{groupId:`1`,title:`Nytt søk`,label:(0,c.jsx)(o,{params:[{type:`search`,value:t,label:t}]}),linkIcon:!0},{groupId:`1`,title:`Nytt søk + filter`,label:(0,c.jsx)(o,{params:[{type:`search`,value:t,label:t},{type:`filter`,value:`Test`,label:`2 filter`}]}),linkIcon:!0},{groupId:`2`,title:`Lagret søk 1`,label:(0,c.jsx)(o,{params:[{type:`search`,value:t,label:`Skattemelding`},{type:`filter`,value:`Test`,label:`2 filter`}]}),linkIcon:!0},{groupId:`2`,title:`Lagret søk 2`,label:(0,c.jsx)(o,{params:[{type:`filter`,value:`Test`,label:`Skatteetaten`}]}),linkIcon:!0}]};return(0,c.jsx)(i,{...e,value:t,onChange:e=>n(e.target.value),onClear:()=>n(``),menu:r})},x={parameters:{screenshot:{skip:!0}},render:e=>(0,c.jsx)(b,{...e,id:`linked-search`}),play:async({canvasElement:e})=>{let t=f(e),n=e.ownerDocument,r=t.getByRole(`combobox`);l(r).toHaveAttribute(`aria-expanded`,`false`),l(r).not.toHaveAttribute(`aria-controls`),await u.type(r,`s`),await d(()=>l(r).toHaveAttribute(`aria-expanded`,`true`));let i=n.getElementById(r.getAttribute(`aria-controls`)??``);l(i).toHaveAttribute(`role`,`listbox`),l(i).toBe(t.getByRole(`listbox`)),l(i).toHaveAccessibleName(`Forslag`),await u.keyboard(`{ArrowDown}`),await d(()=>l(r.getAttribute(`aria-activedescendant`)).toBeTruthy());let a=n.getElementById(r.getAttribute(`aria-activedescendant`)??``);l(a).toHaveAttribute(`role`,`option`),l(i?.contains(a??null)).toBe(!0),await u.keyboard(`{Escape}`),await d(()=>l(r).toHaveAttribute(`aria-expanded`,`false`))}},_.__docgenInfo={description:``,methods:[],displayName:`DebouncedQuery`,props:{inputSize:{required:!1,tsType:{name:`DsInputProps['size']`,raw:`DsInputProps['size']`},description:`Width of input in count of characters`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`}]},description:`Change size of input, according to predefined field sizes`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:``},ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLInputElement`}],raw:`Ref<HTMLInputElement>`},description:``},className:{required:!1,tsType:{name:`string`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},value:{required:!1,tsType:{name:`intersection['value']`,raw:`InputProps['value']`},description:``},label:{required:!1,tsType:{name:`intersection['label']`,raw:`FieldBaseProps['label']`},description:``},hideLabel:{required:!1,tsType:{name:`boolean`},description:``},clearButtonAltText:{required:!1,tsType:{name:`string`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},loadingLabel:{required:!1,tsType:{name:`string`},description:``},onClear:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},menu:{required:!1,tsType:{name:`SearchFieldMenuProps`},description:``}}},v.__docgenInfo={description:``,methods:[],displayName:`Controlled`,props:{inputSize:{required:!1,tsType:{name:`DsInputProps['size']`,raw:`DsInputProps['size']`},description:`Width of input in count of characters`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`}]},description:`Change size of input, according to predefined field sizes`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:``},ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLInputElement`}],raw:`Ref<HTMLInputElement>`},description:``},className:{required:!1,tsType:{name:`string`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},value:{required:!1,tsType:{name:`intersection['value']`,raw:`InputProps['value']`},description:``},label:{required:!1,tsType:{name:`intersection['label']`,raw:`FieldBaseProps['label']`},description:``},hideLabel:{required:!1,tsType:{name:`boolean`},description:``},clearButtonAltText:{required:!1,tsType:{name:`string`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},loadingLabel:{required:!1,tsType:{name:`string`},description:``},onClear:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},menu:{required:!1,tsType:{name:`SearchFieldMenuProps`},description:``}}},y.__docgenInfo={description:``,methods:[],displayName:`Collapsible`,props:{inputSize:{required:!1,tsType:{name:`DsInputProps['size']`,raw:`DsInputProps['size']`},description:`Width of input in count of characters`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`}]},description:`Change size of input, according to predefined field sizes`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:``},ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLInputElement`}],raw:`Ref<HTMLInputElement>`},description:``},className:{required:!1,tsType:{name:`string`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},value:{required:!1,tsType:{name:`intersection['value']`,raw:`InputProps['value']`},description:``},label:{required:!1,tsType:{name:`intersection['label']`,raw:`FieldBaseProps['label']`},description:``},hideLabel:{required:!1,tsType:{name:`boolean`},description:``},clearButtonAltText:{required:!1,tsType:{name:`string`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},loadingLabel:{required:!1,tsType:{name:`string`},description:``},onClear:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},menu:{required:!1,tsType:{name:`SearchFieldMenuProps`},description:``}}},b.__docgenInfo={description:``,methods:[],displayName:`Autocomplete`,props:{inputSize:{required:!1,tsType:{name:`DsInputProps['size']`,raw:`DsInputProps['size']`},description:`Width of input in count of characters`},size:{required:!1,tsType:{name:`union`,raw:`'xs' | 'sm' | 'md' | 'lg'`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'sm'`},{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`}]},description:`Change size of input, according to predefined field sizes`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:``},ref:{required:!1,tsType:{name:`Ref`,elements:[{name:`HTMLInputElement`}],raw:`Ref<HTMLInputElement>`},description:``},className:{required:!1,tsType:{name:`string`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},value:{required:!1,tsType:{name:`intersection['value']`,raw:`InputProps['value']`},description:``},label:{required:!1,tsType:{name:`intersection['label']`,raw:`FieldBaseProps['label']`},description:``},hideLabel:{required:!1,tsType:{name:`boolean`},description:``},clearButtonAltText:{required:!1,tsType:{name:`string`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},loadingLabel:{required:!1,tsType:{name:`string`},description:``},onClear:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},menu:{required:!1,tsType:{name:`SearchFieldMenuProps`},description:``}}},S=[`Default`,`HiddenLabel`,`ClearButton`,`DebouncedQuery`,`Controlled`,`Collapsible`,`Autocomplete`,`AutocompleteIsLinked`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Søk'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Search',
    hideLabel: true,
    placeholder: 'Søk'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Søk',
    value: 'Test',
    onClear: () => {
      console.log('Clear');
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
  const [q, setQ] = useState('');
  return <SearchField {...args} value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} />;
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
  const [q, setQ] = useState('');
  return <SearchField {...args} collapsible value={q} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} />;
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(args: SearchFieldProps) => {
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`The field controls the list of suggestions, which has a name also when the app gives none.`,...x.parameters?.docs?.description}}}})))()}C();export{b as Autocomplete,x as AutocompleteIsLinked,g as ClearButton,y as Collapsible,v as Controlled,_ as DebouncedQuery,m as Default,h as HiddenLabel,S as __namedExportsOrder,p as default};