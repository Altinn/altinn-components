import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./SearchField-D0yVIKL3.js";var r,i,a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),{expect:r,within:i}=__STORYBOOK_MODULE_TEST__,a={title:`Menu/Accessibility`,component:n,parameters:{a11y:{test:`error`}}},o={args:{open:!0,keyboardEvents:!0,items:[{role:`radio`,name:`partyScope`,groupId:`1`,title:`Alle aktører`,value:`ALL_PARTIES`,checked:!0},{role:`radio`,name:`partyScope`,groupId:`2`,title:`Personer`,value:`PERSONS`},{role:`radio`,name:`partyScope`,groupId:`2`,title:`Virksomheter`,value:`COMPANIES`}]}},s={args:{open:!0,keyboardEvents:!0,items:[{role:`checkbox`,name:`status`,groupId:`1`,title:`Ulest`,value:`unread`,checked:!0},{role:`checkbox`,name:`status`,groupId:`1`,title:`Krever handling`,value:`requires-action`}]}},c={args:{open:!0,keyboardEvents:!0,items:[{id:`inbox`,title:`Innboks`,href:`#`},{id:`drafts`,title:`Utkast`,href:`#`}]}},l={args:{open:!0,keyboardEvents:!0,a11yMode:`listbox`,"aria-label":`Status`,groups:{1:{title:`Velg status`},2:{title:`Annet`}},items:[{role:`checkbox`,name:`status`,groupId:`1`,title:`Ulest`,value:`unread`,checked:!0},{role:`checkbox`,name:`status`,groupId:`1`,title:`Krever handling`,value:`requires-action`},{role:`checkbox`,name:`status`,groupId:`2`,title:`Arkivert`,value:`archived`}]},play:async({canvasElement:e})=>{let t=i(e).getByRole(`listbox`,{name:`Status`}),n=i(t).getByRole(`group`,{name:`Velg status`});r(i(n).getAllByRole(`option`)).toHaveLength(2),r(i(t).getByRole(`group`,{name:`Annet`})).toBeInTheDocument(),r(i(t).getAllByRole(`option`)).toHaveLength(3);let a=i(t).getByText(`Velg status`);r(a).toHaveAttribute(`aria-hidden`,`true`),r(n).toHaveAttribute(`aria-labelledby`,a.id)}},u={parameters:{screenshot:{skip:!0}},args:{a11yMode:`listbox`,"aria-label":`Status ...`,groups:{1:{title:`Velg status`}},items:[{role:`checkbox`,name:`unread`,groupId:`1`,title:`Ulest`,value:`true`},{role:`checkbox`,name:`status`,groupId:`2`,title:`Krever handling`,value:`requires-action`},{role:`checkbox`,name:`status`,groupId:`2`,title:`Avventer`,value:`awaiting`},{role:`checkbox`,name:`status`,groupId:`3`,title:`Ingen status`,value:`undefined`}]},play:async({canvasElement:e})=>{let t=i(e).getByRole(`listbox`,{name:`Velg status`});r(i(t).queryAllByRole(`group`)).toHaveLength(0),r(i(t).getAllByRole(`option`)).toHaveLength(4),r(i(t).getByText(`Velg status`)).toHaveAttribute(`aria-hidden`,`true`)}},d={parameters:{screenshot:{skip:!0}},args:{...u.args,virtualized:!0},play:async({canvasElement:e})=>{let t=await i(e).findByRole(`listbox`,{name:`Velg status`});r(i(t).queryAllByRole(`group`)).toHaveLength(0);let n=await i(t).findAllByRole(`option`);r(n).toHaveLength(4),r(n.map(e=>e.getAttribute(`aria-posinset`))).toEqual([`1`,`2`,`3`,`4`]),r(n.every(e=>e.getAttribute(`aria-setsize`)===`4`)).toBe(!0)}},f={parameters:{screenshot:{skip:!0}},args:{a11yMode:`listbox`,"aria-label":`Aktører`,items:[{id:`a`,title:`Alfa Bar & Brød`,description:`Org.nr. 551 415 161, hovedenhet`,badge:{label:`Slettet`}},{id:`b`,title:`Alfa Bar & Brød`,description:`Org.nr. 551 415 162, underenhet`},{id:`c`,title:`Innboks`,count:3},{id:`d`,title:`Uten mer`}]},play:async({canvasElement:e})=>{let t=i(e).getAllByRole(`option`);r(t[0]).toHaveAccessibleName(`Alfa Bar & Brød`),r(t[0]).toHaveAccessibleDescription(`Org.nr. 551 415 161, hovedenhet Slettet`),r(t[1]).toHaveAccessibleName(`Alfa Bar & Brød`),r(t[1]).toHaveAccessibleDescription(`Org.nr. 551 415 162, underenhet`),r(t[2]).toHaveAccessibleName(`Innboks`),r(t[2]).toHaveAccessibleDescription(`3`),r(t[3]).not.toHaveAttribute(`aria-describedby`)}},p={args:{a11yMode:`navigation`,groups:{main:{},shortcuts:{title:`Snarveier`}},items:[{id:`inbox`,groupId:`main`,title:`Innboks`,href:`#`,selected:!0,expanded:!0,items:[{id:`drafts`,title:`Utkast`,href:`#`},{id:`sent`,title:`Sendt`,href:`#`}]},{id:`more`,groupId:`main`,title:`Mer`,expanded:!1,items:[{id:`bin`,title:`Papirkurv`,href:`#`}]},{id:`new`,groupId:`shortcuts`,title:`Nytt skjema`,href:`#`},{id:`profile`,groupId:`shortcuts`,title:`Profil`,href:`#`}]},play:async({canvasElement:e})=>{let t=i(e),n=t.getByRole(`heading`,{name:`Snarveier`,level:2}),a=t.getByRole(`list`,{name:`Snarveier`});r(n.nextElementSibling).toBe(a),r(i(a).getAllByRole(`listitem`)).toHaveLength(2),r(e.querySelectorAll(`[role="menu"], [role="menuitem"], [aria-haspopup]`)).toHaveLength(0);let o=t.getByRole(`link`,{name:`Innboks`});r(o).not.toHaveAttribute(`aria-expanded`),r(o).not.toHaveAttribute(`aria-controls`),r(o).toHaveAttribute(`aria-current`,`page`),r(t.getByRole(`link`,{name:`Utkast`})).toBeInTheDocument(),r(t.getByRole(`button`,{name:`Mer`})).toHaveAttribute(`aria-expanded`,`false`)}},m=[`RadioOptions`,`CheckboxOptions`,`LinkOptions`,`GroupHeading`,`ListTitle`,`ListTitleVirtualized`,`ItemDescription`,`NavigationHeadings`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    keyboardEvents: true,
    items: [{
      role: 'radio',
      name: 'partyScope',
      groupId: '1',
      title: 'Alle aktører',
      value: 'ALL_PARTIES',
      checked: true
    }, {
      role: 'radio',
      name: 'partyScope',
      groupId: '2',
      title: 'Personer',
      value: 'PERSONS'
    }, {
      role: 'radio',
      name: 'partyScope',
      groupId: '2',
      title: 'Virksomheter',
      value: 'COMPANIES'
    }]
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    keyboardEvents: true,
    items: [{
      role: 'checkbox',
      name: 'status',
      groupId: '1',
      title: 'Ulest',
      value: 'unread',
      checked: true
    }, {
      role: 'checkbox',
      name: 'status',
      groupId: '1',
      title: 'Krever handling',
      value: 'requires-action'
    }]
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    keyboardEvents: true,
    items: [{
      id: 'inbox',
      title: 'Innboks',
      href: '#'
    }, {
      id: 'drafts',
      title: 'Utkast',
      href: '#'
    }]
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    keyboardEvents: true,
    a11yMode: 'listbox',
    'aria-label': 'Status',
    groups: {
      1: {
        title: 'Velg status'
      },
      2: {
        title: 'Annet'
      }
    },
    items: [{
      role: 'checkbox',
      name: 'status',
      groupId: '1',
      title: 'Ulest',
      value: 'unread',
      checked: true
    }, {
      role: 'checkbox',
      name: 'status',
      groupId: '1',
      title: 'Krever handling',
      value: 'requires-action'
    }, {
      role: 'checkbox',
      name: 'status',
      groupId: '2',
      title: 'Arkivert',
      value: 'archived'
    }]
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const listbox = within(canvasElement).getByRole('listbox', {
      name: 'Status'
    });
    const group = within(listbox).getByRole('group', {
      name: 'Velg status'
    });
    expect(within(group).getAllByRole('option')).toHaveLength(2);
    expect(within(listbox).getByRole('group', {
      name: 'Annet'
    })).toBeInTheDocument();
    expect(within(listbox).getAllByRole('option')).toHaveLength(3);
    const title = within(listbox).getByText('Velg status');
    expect(title).toHaveAttribute('aria-hidden', 'true');
    expect(group).toHaveAttribute('aria-labelledby', title.id);
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  args: {
    a11yMode: 'listbox',
    'aria-label': 'Status ...',
    groups: {
      1: {
        title: 'Velg status'
      }
    },
    items: [{
      role: 'checkbox',
      name: 'unread',
      groupId: '1',
      title: 'Ulest',
      value: 'true'
    }, {
      role: 'checkbox',
      name: 'status',
      groupId: '2',
      title: 'Krever handling',
      value: 'requires-action'
    }, {
      role: 'checkbox',
      name: 'status',
      groupId: '2',
      title: 'Avventer',
      value: 'awaiting'
    }, {
      role: 'checkbox',
      name: 'status',
      groupId: '3',
      title: 'Ingen status',
      value: 'undefined'
    }]
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const listbox = canvas.getByRole('listbox', {
      name: 'Velg status'
    });
    expect(within(listbox).queryAllByRole('group')).toHaveLength(0);
    expect(within(listbox).getAllByRole('option')).toHaveLength(4);
    expect(within(listbox).getByText('Velg status')).toHaveAttribute('aria-hidden', 'true');
  }
}`,...u.parameters?.docs?.source},description:{story:`A single title on the first group names the whole list, not a group around the first options.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  args: {
    ...ListTitle.args,
    virtualized: true
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const listbox = await canvas.findByRole('listbox', {
      name: 'Velg status'
    });
    expect(within(listbox).queryAllByRole('group')).toHaveLength(0);
    const options = await within(listbox).findAllByRole('option');
    expect(options).toHaveLength(4);
    expect(options.map(option => option.getAttribute('aria-posinset'))).toEqual(['1', '2', '3', '4']);
    expect(options.every(option => option.getAttribute('aria-setsize') === '4')).toBe(true);
  }
}`,...d.parameters?.docs?.source},description:{story:`The same in a virtualized list, where each option also states its position among all of them.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  args: {
    a11yMode: 'listbox',
    'aria-label': 'Aktører',
    items: [{
      id: 'a',
      title: 'Alfa Bar & Brød',
      description: 'Org.nr. 551 415 161, hovedenhet',
      badge: {
        label: 'Slettet'
      }
    }, {
      id: 'b',
      title: 'Alfa Bar & Brød',
      description: 'Org.nr. 551 415 162, underenhet'
    }, {
      id: 'c',
      title: 'Innboks',
      count: 3
    }, {
      id: 'd',
      title: 'Uten mer'
    }]
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const options = within(canvasElement).getAllByRole('option');
    expect(options[0]).toHaveAccessibleName('Alfa Bar & Brød');
    expect(options[0]).toHaveAccessibleDescription('Org.nr. 551 415 161, hovedenhet Slettet');
    expect(options[1]).toHaveAccessibleName('Alfa Bar & Brød');
    expect(options[1]).toHaveAccessibleDescription('Org.nr. 551 415 162, underenhet');
    expect(options[2]).toHaveAccessibleName('Innboks');
    expect(options[2]).toHaveAccessibleDescription('3');
    expect(options[3]).not.toHaveAttribute('aria-describedby');
  }
}`,...f.parameters?.docs?.source},description:{story:`The title is the name of an item. Count, description and badge are read after it, as its description.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    a11yMode: 'navigation',
    groups: {
      main: {},
      shortcuts: {
        title: 'Snarveier'
      }
    },
    items: [{
      id: 'inbox',
      groupId: 'main',
      title: 'Innboks',
      href: '#',
      selected: true,
      expanded: true,
      items: [{
        id: 'drafts',
        title: 'Utkast',
        href: '#'
      }, {
        id: 'sent',
        title: 'Sendt',
        href: '#'
      }]
    }, {
      id: 'more',
      groupId: 'main',
      title: 'Mer',
      expanded: false,
      items: [{
        id: 'bin',
        title: 'Papirkurv',
        href: '#'
      }]
    }, {
      id: 'new',
      groupId: 'shortcuts',
      title: 'Nytt skjema',
      href: '#'
    }, {
      id: 'profile',
      groupId: 'shortcuts',
      title: 'Profil',
      href: '#'
    }]
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', {
      name: 'Snarveier',
      level: 2
    });
    const shortcuts = canvas.getByRole('list', {
      name: 'Snarveier'
    });
    expect(heading.nextElementSibling).toBe(shortcuts);
    expect(within(shortcuts).getAllByRole('listitem')).toHaveLength(2);
    expect(canvasElement.querySelectorAll('[role="menu"], [role="menuitem"], [aria-haspopup]')).toHaveLength(0);
    const inbox = canvas.getByRole('link', {
      name: 'Innboks'
    });
    expect(inbox).not.toHaveAttribute('aria-expanded');
    expect(inbox).not.toHaveAttribute('aria-controls');
    expect(inbox).toHaveAttribute('aria-current', 'page');
    expect(canvas.getByRole('link', {
      name: 'Utkast'
    })).toBeInTheDocument();
    expect(canvas.getByRole('button', {
      name: 'Mer'
    })).toHaveAttribute('aria-expanded', 'false');
  }
}`,...p.parameters?.docs?.source},description:{story:`In a plain list of links each group title is a real heading, followed by its own list.`,...p.parameters?.docs?.description}}}})))()}h();export{s as CheckboxOptions,l as GroupHeading,f as ItemDescription,c as LinkOptions,u as ListTitle,d as ListTitleVirtualized,p as NavigationHeadings,o as RadioOptions,m as __namedExportsOrder,a as default};