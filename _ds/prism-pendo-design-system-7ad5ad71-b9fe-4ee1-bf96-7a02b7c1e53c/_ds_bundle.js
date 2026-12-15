/* @ds-bundle: {"format":4,"namespace":"PrismPendoDesignSystem_7ad5ad","components":[{"name":"Button","sourcePath":"components/Button.jsx"},{"name":"Tag","sourcePath":"components/Tag.jsx"}],"sourceHashes":{"components/Button.jsx":"e543c2bc7b00","components/Tag.jsx":"d11390efecd6","ui_kits/pendo_app/Atoms.jsx":"23e2fad0cff5","ui_kits/pendo_app/Screens.jsx":"ac3933b636a5","ui_kits/pendo_app/Shell.jsx":"edd90b7f749d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PrismPendoDesignSystem_7ad5ad = window.PrismPendoDesignSystem_7ad5ad || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/Button.jsx
try { (() => {
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  onClick
}) {
  const v = {
    primary: {
      background: '#1a7f93',
      color: '#fff'
    },
    secondary: {
      background: '#fff',
      color: '#1a7f93',
      borderColor: '#1a7f93'
    },
    tertiary: {
      background: 'transparent',
      color: '#1a7f93'
    },
    destructive: {
      background: '#ce0000',
      color: '#fff'
    }
  };
  const dis = disabled ? {
    background: '#eaecf1',
    color: '#babcc5',
    borderColor: 'transparent'
  } : null;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    disabled: disabled,
    style: {
      fontFamily: 'Inter, sans-serif',
      fontWeight: 700,
      fontSize: 14.222,
      lineHeight: 1.5,
      borderRadius: 3,
      border: '1px solid transparent',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      cursor: disabled ? 'not-allowed' : 'pointer',
      padding: size === 'sm' ? '6px 12px' : '8px 14px',
      ...v[variant],
      ...dis
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Button.jsx", error: String((e && e.message) || e) }); }

// components/Tag.jsx
try { (() => {
function Tag({
  tone = 'neutral',
  children
}) {
  const tones = {
    neutral: ['#eaecf1', '#4a4c55'],
    teal: ['#ebfafd', '#135a71'],
    success: ['#f3fcf7', '#009855'],
    warning: ['#fff8f1', '#b05a00'],
    danger: ['#fffafa', '#ce0000'],
    info: ['#f1fbfe', '#006184'],
    beta: ['#f1e7fc', '#7423e2'],
    ai: ['#fff0fe', '#d035c1'],
    pank: ['#ff4876', '#ffffff']
  };
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'Inter, sans-serif',
      fontSize: 12,
      fontWeight: 600,
      padding: '2px 8px',
      borderRadius: 3,
      background: t[0],
      color: t[1],
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Tag.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pendo_app/Atoms.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Shared Prism components for Pendo App UI kit.
const {
  useState
} = React;
const Icon = ({
  name,
  size = 16,
  color,
  style,
  ...rest
}) => /*#__PURE__*/React.createElement("i", _extends({
  "data-lucide": name,
  style: {
    width: size,
    height: size,
    color,
    display: 'inline-flex',
    ...style
  }
}, rest));
const Button = ({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  onClick,
  disabled
}) => {
  const base = {
    fontFamily: 'Inter, sans-serif',
    fontWeight: 700,
    fontSize: 14.222,
    lineHeight: 1.5,
    borderRadius: 3,
    border: '1px solid transparent',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    cursor: disabled ? 'not-allowed' : 'pointer',
    padding: size === 'sm' ? '6px 12px' : '8px 14px',
    transition: 'background 120ms ease'
  };
  const variants = {
    primary: {
      background: '#1a7f93',
      color: 'white'
    },
    secondary: {
      background: 'white',
      color: '#1a7f93',
      borderColor: '#1a7f93'
    },
    tertiary: {
      background: 'transparent',
      color: '#1a7f93'
    },
    destructive: {
      background: '#ce0000',
      color: 'white'
    },
    ghostDark: {
      background: 'transparent',
      color: 'rgba(255,255,255,0.85)'
    }
  };
  const dis = disabled ? {
    background: '#eaecf1',
    color: '#babcc5',
    borderColor: 'transparent'
  } : null;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    disabled: disabled,
    style: {
      ...base,
      ...variants[variant],
      ...dis
    },
    onMouseEnter: e => !disabled && variant === 'primary' && (e.currentTarget.style.background = '#135a71'),
    onMouseLeave: e => !disabled && variant === 'primary' && (e.currentTarget.style.background = '#1a7f93')
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 14
  }), children);
};
const Tag = ({
  tone = 'neutral',
  children
}) => {
  const tones = {
    neutral: {
      bg: '#eaecf1',
      fg: '#4a4c55'
    },
    teal: {
      bg: '#ebfafd',
      fg: '#135a71'
    },
    success: {
      bg: '#f3fcf7',
      fg: '#009855'
    },
    warning: {
      bg: '#fff8f1',
      fg: '#b05a00'
    },
    danger: {
      bg: '#fffafa',
      fg: '#ce0000'
    },
    info: {
      bg: '#f1fbfe',
      fg: '#006184'
    },
    beta: {
      bg: '#f1e7fc',
      fg: '#7423e2'
    },
    ai: {
      bg: '#fff0fe',
      fg: '#d035c1'
    },
    pank: {
      bg: '#ff4876',
      fg: 'white'
    }
  };
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'Inter',
      fontSize: 12,
      fontWeight: 600,
      padding: '2px 8px',
      borderRadius: 3,
      background: t.bg,
      color: t.fg,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, children);
};
const StatusDot = ({
  tone = 'neutral'
}) => {
  const colors = {
    success: '#009855',
    warning: '#dba211',
    danger: '#ce0000',
    neutral: '#babcc5',
    info: '#028cc2'
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      width: 8,
      height: 8,
      borderRadius: 999,
      background: colors[tone],
      marginRight: 8,
      flexShrink: 0
    }
  });
};
const Card = ({
  children,
  style,
  pad = 20
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    background: 'white',
    borderRadius: 8,
    boxShadow: '0 1px 3px rgba(23,4,74,0.08), 0 1px 2px rgba(23,4,74,0.04)',
    padding: pad,
    ...style
  }
}, children);
const MetricCard = ({
  label,
  value,
  delta,
  deltaTone = 'success',
  sub
}) => /*#__PURE__*/React.createElement(Card, {
  pad: 20
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: '#6a6c75',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    fontWeight: 600
  }
}, label), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Sora',
    fontSize: 32,
    fontWeight: 700,
    color: '#2a2c35',
    margin: '6px 0 4px'
  }
}, value), delta && /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: deltaTone === 'success' ? '#009855' : '#ce0000'
  }
}, deltaTone === 'success' ? '▲' : '▼', " ", delta, " ", sub && /*#__PURE__*/React.createElement("span", {
  style: {
    color: '#6a6c75'
  }
}, "\xB7 ", sub)));
const TextField = ({
  label,
  value,
  onChange,
  placeholder,
  help,
  icon
}) => /*#__PURE__*/React.createElement("label", {
  style: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  }
}, label && /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Inter',
    fontSize: 14.2,
    fontWeight: 600,
    color: '#2a2c35'
  }
}, label), /*#__PURE__*/React.createElement("span", {
  style: {
    position: 'relative',
    display: 'flex'
  }
}, icon && /*#__PURE__*/React.createElement(Icon, {
  name: icon,
  size: 14,
  style: {
    position: 'absolute',
    left: 10,
    top: 10,
    color: '#6a6c75'
  }
}), /*#__PURE__*/React.createElement("input", {
  value: value || '',
  onChange: e => onChange?.(e.target.value),
  placeholder: placeholder,
  style: {
    fontFamily: 'Inter',
    fontSize: 14.2,
    padding: icon ? '8px 12px 8px 32px' : '8px 12px',
    border: '1px solid #dadce5',
    borderRadius: 4,
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
    background: 'white',
    color: '#2a2c35'
  },
  onFocus: e => {
    e.target.style.borderColor = '#1a7f93';
    e.target.style.boxShadow = '0 0 0 3px rgba(26,127,147,0.25)';
  },
  onBlur: e => {
    e.target.style.borderColor = '#dadce5';
    e.target.style.boxShadow = 'none';
  }
})), help && /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 12.6,
    color: '#6a6c75'
  }
}, help));
Object.assign(window, {
  Icon,
  Button,
  Tag,
  StatusDot,
  Card,
  MetricCard,
  TextField
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pendo_app/Atoms.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pendo_app/Screens.jsx
try { (() => {
// Dashboard, table, and modal screens for the Pendo App UI kit.
const {
  useState: useState2
} = React;
const SparkLine = ({
  points,
  color = '#1a7f93',
  fill = '#ebfafd'
}) => {
  const w = 100,
    h = 32;
  const min = Math.min(...points),
    max = Math.max(...points);
  const pts = points.map((v, i) => {
    const x = i / (points.length - 1) * w;
    const y = h - (v - min) / (max - min || 1) * h;
    return `${x},${y}`;
  });
  return /*#__PURE__*/React.createElement("svg", {
    width: w,
    height: h,
    viewBox: `0 0 ${w} ${h}`
  }, /*#__PURE__*/React.createElement("polyline", {
    points: `0,${h} ${pts.join(' ')} ${w},${h}`,
    fill: fill
  }), /*#__PURE__*/React.createElement("polyline", {
    points: pts.join(' '),
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
};
const BarChart = () => {
  const data = [42, 58, 55, 72, 68, 84, 91, 78, 95, 88, 102, 115];
  const max = Math.max(...data);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const chartH = 160;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 8,
      paddingTop: 12
    }
  }, data.map((v, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: v / max * chartH,
      background: '#1a7f93',
      borderRadius: '3px 3px 0 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Inter',
      fontSize: 10.5,
      color: '#6a6c75'
    }
  }, months[i]))));
};
const Dashboard = ({
  onOpenGuide
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '28px 32px',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    overflowY: 'auto'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end'
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
  style: {
    fontFamily: 'Sora',
    fontSize: 28,
    fontWeight: 700,
    margin: 0,
    color: '#2a2c35'
  }
}, "Home"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#6a6c75',
    marginTop: 4
  }
}, "Welcome back, Ari. Here's what's happening in Acme Web App.")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 8
  }
}, /*#__PURE__*/React.createElement(Button, {
  variant: "secondary",
  icon: "filter"
}, "Last 30 days"), /*#__PURE__*/React.createElement(Button, {
  variant: "primary",
  icon: "plus"
}, "Create guide"))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16
  }
}, /*#__PURE__*/React.createElement(MetricCard, {
  label: "Weekly active users",
  value: "12,840",
  delta: "4.2%",
  sub: "vs last week"
}), /*#__PURE__*/React.createElement(MetricCard, {
  label: "Avg. session length",
  value: "7m 12s",
  delta: "1.8%",
  sub: "vs last week"
}), /*#__PURE__*/React.createElement(MetricCard, {
  label: "NPS",
  value: "42",
  delta: "3 pts",
  deltaTone: "danger",
  sub: "vs last month"
}), /*#__PURE__*/React.createElement(MetricCard, {
  label: "Guide completion",
  value: "62%",
  delta: "5.1%",
  sub: "vs last week"
})), /*#__PURE__*/React.createElement(Card, {
  pad: 24
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: 600,
    color: '#2a2c35'
  }
}, "Active users"), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 13,
    color: '#6a6c75'
  }
}, "Daily, last 12 months")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 6
  }
}, /*#__PURE__*/React.createElement(Tag, {
  tone: "teal"
}, "Users"), /*#__PURE__*/React.createElement(Tag, {
  tone: "beta"
}, "Segment: All"))), /*#__PURE__*/React.createElement(BarChart, null)), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: 16
  }
}, /*#__PURE__*/React.createElement(Card, {
  pad: 20
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: 600
  }
}, "Guides"), /*#__PURE__*/React.createElement("a", {
  href: "#",
  style: {
    fontFamily: 'Inter',
    fontSize: 13,
    fontWeight: 600,
    color: '#1a7f93'
  }
}, "View all \u2192")), /*#__PURE__*/React.createElement("table", {
  style: {
    width: '100%',
    borderCollapse: 'collapse',
    fontFamily: 'Inter',
    fontSize: 14
  }
}, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
  style: {
    textAlign: 'left',
    color: '#6a6c75',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  }
}, /*#__PURE__*/React.createElement("th", {
  style: {
    padding: '8px 10px',
    borderBottom: '1px solid #eaecf1',
    fontWeight: 600
  }
}, "Name"), /*#__PURE__*/React.createElement("th", {
  style: {
    padding: '8px 10px',
    borderBottom: '1px solid #eaecf1',
    fontWeight: 600
  }
}, "Status"), /*#__PURE__*/React.createElement("th", {
  style: {
    padding: '8px 10px',
    borderBottom: '1px solid #eaecf1',
    fontWeight: 600
  }
}, "Views"), /*#__PURE__*/React.createElement("th", {
  style: {
    padding: '8px 10px',
    borderBottom: '1px solid #eaecf1',
    fontWeight: 600
  }
}, "Completion"), /*#__PURE__*/React.createElement("th", {
  style: {
    padding: '8px 10px',
    borderBottom: '1px solid #eaecf1',
    fontWeight: 600
  }
}, "Trend"))), /*#__PURE__*/React.createElement("tbody", null, [['Onboarding walkthrough', 'success', 'Published', '4,281', '62%', [20, 25, 30, 28, 35, 42, 48]], ['Feature spotlight — AI', 'beta', 'Beta', '1,104', '38%', [10, 12, 14, 20, 28, 30, 34]], ['Billing reminder', 'warning', 'Draft', '—', '—', [0, 0, 0, 0, 0, 0, 0]], ['Win-back (inactive)', 'success', 'Published', '892', '44%', [18, 22, 20, 24, 28, 26, 30]], ['Annual survey', 'danger', 'Paused', '2,109', '71%', [40, 38, 36, 30, 28, 25, 22]]].map(([name, tone, label, views, comp, spark], i) => /*#__PURE__*/React.createElement("tr", {
  key: i,
  style: {
    cursor: 'pointer'
  },
  onClick: () => onOpenGuide?.(name),
  onMouseEnter: e => e.currentTarget.style.background = '#ebfafd',
  onMouseLeave: e => e.currentTarget.style.background = 'transparent'
}, /*#__PURE__*/React.createElement("td", {
  style: {
    padding: '12px 10px',
    borderBottom: '1px solid #f4f4f7',
    fontWeight: 500,
    color: '#2a2c35'
  }
}, name), /*#__PURE__*/React.createElement("td", {
  style: {
    padding: '12px 10px',
    borderBottom: '1px solid #f4f4f7'
  }
}, /*#__PURE__*/React.createElement(Tag, {
  tone: tone
}, label)), /*#__PURE__*/React.createElement("td", {
  style: {
    padding: '12px 10px',
    borderBottom: '1px solid #f4f4f7',
    color: '#4a4c55'
  }
}, views), /*#__PURE__*/React.createElement("td", {
  style: {
    padding: '12px 10px',
    borderBottom: '1px solid #f4f4f7',
    color: '#4a4c55'
  }
}, comp), /*#__PURE__*/React.createElement("td", {
  style: {
    padding: '12px 10px',
    borderBottom: '1px solid #f4f4f7'
  }
}, /*#__PURE__*/React.createElement(SparkLine, {
  points: spark
}))))))), /*#__PURE__*/React.createElement(Card, {
  pad: 20
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: 600,
    marginBottom: 12
  }
}, "Activity"), [['success', 'Guide published', 'Onboarding walkthrough · 2m ago'], ['info', 'New segment created', 'Activated users · 18m ago'], ['warning', 'Sync delayed', 'Data pipeline · 1h ago'], ['neutral', 'Teammate invited', 'erica@acme.co · 3h ago'], ['danger', 'Integration error', 'Salesforce · yesterday']].map(([tone, title, meta], i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  style: {
    display: 'flex',
    alignItems: 'flex-start',
    padding: '10px 0',
    borderBottom: i < 4 ? '1px solid #f4f4f7' : 'none'
  }
}, /*#__PURE__*/React.createElement(StatusDot, {
  tone: tone
}), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 13.5
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    color: '#2a2c35',
    fontWeight: 500
  }
}, title), /*#__PURE__*/React.createElement("div", {
  style: {
    color: '#6a6c75',
    fontSize: 12.6
  }
}, meta)))))));
const CreateGuideModal = ({
  open,
  onClose,
  onCreate
}) => {
  const [name, setName] = useState2('Activation nudge');
  const [audience, setAudience] = useState2('New users (first 7 days)');
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(6,1,25,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 50
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      background: 'white',
      borderRadius: 12,
      width: 520,
      boxShadow: '0 20px 40px rgba(23,4,74,0.2)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 24px',
      borderBottom: '1px solid #eaecf1',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Sora',
      fontSize: 20,
      fontWeight: 600
    }
  }, "Create guide"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: '#6a6c75'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(TextField, {
    label: "Guide name",
    value: name,
    onChange: setName
  }), /*#__PURE__*/React.createElement(TextField, {
    label: "Audience",
    value: audience,
    onChange: setAudience,
    help: "Who sees this guide.",
    icon: "users"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Inter',
      fontSize: 14.2,
      fontWeight: 600,
      marginBottom: 6
    }
  }, "Type"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, ['Walkthrough', 'Tooltip', 'Lightbox', 'Banner'].map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    tone: t === 'Walkthrough' ? 'teal' : 'neutral'
  }, t))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 24px',
      borderTop: '1px solid #eaecf1',
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      background: '#f8f8f9'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onCreate?.(name)
  }, "Create guide"))));
};
Object.assign(window, {
  Dashboard,
  CreateGuideModal,
  SparkLine,
  BarChart
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pendo_app/Screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/pendo_app/Shell.jsx
try { (() => {
// Sidebar + TopBar for Pendo App UI kit — matches production Pendo nav.
const {
  useState: useStateShell
} = React;
const NavItem = ({
  icon,
  name,
  active,
  expandable,
  expanded,
  onClick,
  shortcut,
  badge
}) => /*#__PURE__*/React.createElement("button", {
  onClick: onClick,
  style: {
    width: '100%',
    background: active ? '#eaecf1' : 'transparent',
    border: 'none',
    color: '#2a2c35',
    textAlign: 'left',
    padding: '7px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: active ? 600 : 500,
    cursor: 'pointer',
    borderRadius: 4,
    margin: '1px 8px',
    width: 'calc(100% - 16px)'
  },
  onMouseEnter: e => !active && (e.currentTarget.style.background = '#f4f4f7'),
  onMouseLeave: e => !active && (e.currentTarget.style.background = 'transparent')
}, /*#__PURE__*/React.createElement(Icon, {
  name: icon,
  size: 16,
  style: {
    color: '#4a4c55',
    flexShrink: 0
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    flex: 1
  }
}, name), shortcut && /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: '#6a6c75',
    fontWeight: 500
  }
}, shortcut), badge && /*#__PURE__*/React.createElement(Icon, {
  name: badge,
  size: 14,
  style: {
    color: '#4a4c55'
  }
}), expandable && /*#__PURE__*/React.createElement(Icon, {
  name: "chevron-down",
  size: 14,
  style: {
    color: '#6a6c75',
    transform: expanded ? 'rotate(180deg)' : 'none',
    transition: 'transform 150ms'
  }
}));
const NavSectionLabel = ({
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'Inter',
    fontSize: 10.5,
    fontWeight: 700,
    color: '#898993',
    letterSpacing: '0.1em',
    padding: '16px 20px 6px'
  }
}, children);
const Sidebar = ({
  active,
  onNav
}) => {
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 240,
      background: '#ffffff',
      borderRight: '1px solid #eaecf1',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      paddingBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px 10px',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "menu",
    size: 18,
    style: {
      color: '#2a2c35',
      cursor: 'pointer'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 22,
      height: 22,
      background: '#ff4876',
      clipPath: 'polygon(0 50%,50% 50%,50% 100%,100% 50%,100% 0,50% 0)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'Sora',
      fontWeight: 700,
      fontSize: 22,
      color: '#2a2c35',
      letterSpacing: '-0.01em'
    }
  }, "pendo"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 12px 10px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      width: '100%',
      background: '#ce0e5c',
      color: 'white',
      border: 'none',
      borderRadius: 4,
      padding: '9px 12px',
      fontFamily: 'Inter',
      fontSize: 14,
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      cursor: 'pointer'
    },
    onMouseEnter: e => e.currentTarget.style.background = '#a50b49',
    onMouseLeave: e => e.currentTarget.style.background = '#ce0e5c'
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 14
  }), " Create new")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavItem, {
    icon: "home",
    name: "Home",
    active: active === 'home',
    onClick: () => onNav('home')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "layout-dashboard",
    name: "Dashboards",
    active: active === 'dashboards',
    onClick: () => onNav('dashboards')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "corner-down-right",
    name: "Go to page",
    shortcut: "\u2318+K",
    onClick: () => onNav('go')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "clock",
    name: "Quick access",
    active: active === 'quick',
    onClick: () => onNav('quick')
  })), /*#__PURE__*/React.createElement(NavSectionLabel, null, "LEARN"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavItem, {
    icon: "layout",
    name: "Product",
    expandable: true,
    active: active === 'product',
    onClick: () => onNav('product')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "users",
    name: "People",
    expandable: true,
    active: active === 'people',
    onClick: () => onNav('people')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "bar-chart-3",
    name: "Analytics",
    expandable: true,
    active: active === 'analytics',
    onClick: () => onNav('analytics')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "play-circle",
    name: "Replay",
    expandable: true,
    active: active === 'replay',
    onClick: () => onNav('replay')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "ear",
    name: "Listen",
    expandable: true,
    active: active === 'listen',
    onClick: () => onNav('listen')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "smile",
    name: "Sentiment",
    active: active === 'sentiment',
    onClick: () => onNav('sentiment')
  })), /*#__PURE__*/React.createElement(NavSectionLabel, null, "ACT"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavItem, {
    icon: "compass",
    name: "Guides",
    expandable: true,
    active: active === 'guides',
    onClick: () => onNav('guides')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "git-merge",
    name: "Orchestrate",
    expandable: true,
    active: active === 'orchestrate',
    onClick: () => onNav('orchestrate')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "map",
    name: "Roadmaps",
    active: active === 'roadmaps',
    onClick: () => onNav('roadmaps')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid #eaecf1',
      paddingTop: 4,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(NavSectionLabel, null, "AVAILABLE UPGRADES"), /*#__PURE__*/React.createElement(NavItem, {
    icon: "target",
    name: "Predict",
    badge: "arrow-up-circle",
    onClick: () => onNav('predict')
  })));
};
const TopBar = ({
  crumbs = [],
  actions
}) => /*#__PURE__*/React.createElement("header", {
  style: {
    height: 52,
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '0 20px',
    borderBottom: '1px solid #eaecf1',
    background: 'white',
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement("button", {
  style: {
    background: 'white',
    border: '1px solid #dadce5',
    borderRadius: 4,
    width: 30,
    height: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: '#4a4c55'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "arrow-left",
  size: 16
})), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontFamily: 'Inter',
    fontSize: 14
  }
}, crumbs.map((c, i) => /*#__PURE__*/React.createElement(React.Fragment, {
  key: i
}, i > 0 && /*#__PURE__*/React.createElement("span", {
  style: {
    color: '#babcc5'
  }
}, "/"), /*#__PURE__*/React.createElement("span", {
  style: {
    color: i === crumbs.length - 1 ? '#1a7f93' : '#1a7f93',
    fontWeight: 600,
    cursor: 'pointer'
  }
}, c))), /*#__PURE__*/React.createElement("span", {
  style: {
    color: '#1a7f93',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 3
  }
}, "Recent dashboards ", /*#__PURE__*/React.createElement(Icon, {
  name: "chevron-down",
  size: 14
}))), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    color: '#4a4c55'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "search",
  size: 18,
  style: {
    cursor: 'pointer'
  }
}), /*#__PURE__*/React.createElement(Icon, {
  name: "bell",
  size: 18,
  style: {
    cursor: 'pointer'
  }
}), /*#__PURE__*/React.createElement(Icon, {
  name: "help-circle",
  size: 18,
  style: {
    cursor: 'pointer'
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    width: 30,
    height: 30,
    borderRadius: 999,
    background: '#ff4876',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Inter',
    fontWeight: 700,
    fontSize: 12,
    cursor: 'pointer'
  }
}, "AM"), actions));
Object.assign(window, {
  Sidebar,
  TopBar,
  NavItem
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/pendo_app/Shell.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Tag = __ds_scope.Tag;

})();
