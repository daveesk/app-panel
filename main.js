const { useState, useEffect } = React;

// ─── Utility ─────────────────────────────────────────────────────────────────
const cn = (...classes) => classes.filter(Boolean).join(' ');

// ─── SVG Icon base ────────────────────────────────────────────────────────────
const Icon = ({ size = 20, strokeWidth = 1.5, className, children, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {children}
  </svg>
);

// ─── Icons ────────────────────────────────────────────────────────────────────
const PlusCircle   = (p) => <Icon {...p}><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></Icon>;
const FlaskConical = (p) => <Icon {...p}><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/></Icon>;
const GitBranch    = (p) => <Icon {...p}><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></Icon>;
const Database     = (p) => <Icon {...p}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></Icon>;
const FolderOpen   = (p) => <Icon {...p}><path d="M6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2A2 2 0 0 0 11.11 6H16a2 2 0 0 1 2 2v2"/></Icon>;
const Beaker       = (p) => <Icon {...p}><path d="M4.5 3h15"/><path d="M6 3v10a6 6 0 0 0 12 0V3"/><path d="M6 14h12"/></Icon>;
const LayoutGrid   = (p) => <Icon {...p}><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></Icon>;
const Settings     = (p) => <Icon {...p}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></Icon>;
const User         = (p) => <Icon {...p}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></Icon>;
const HelpCircle   = (p) => <Icon {...p}><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></Icon>;
const Star         = (p) => <Icon {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></Icon>;
const Play         = (p) => <Icon {...p}><polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="none"/></Icon>;
const ChevronDown  = (p) => <Icon {...p}><path d="m6 9 6 6 6-6"/></Icon>;
const ChevronRight = (p) => <Icon {...p}><path d="m9 18 6-6-6-6"/></Icon>;
const Minus        = (p) => <Icon {...p}><path d="M5 12h14"/></Icon>;
const Plus         = (p) => <Icon {...p}><path d="M5 12h14"/><path d="M12 5v14"/></Icon>;
const Check        = (p) => <Icon {...p}><path d="M20 6 9 17l-5-5"/></Icon>;
const X            = (p) => <Icon {...p}><path d="M18 6 6 18"/><path d="M6 6l12 12"/></Icon>;
const Loader2      = (p) => <Icon {...p}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></Icon>;
const FileIcon     = (p) => <Icon {...p}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></Icon>;
const FolderIcon   = (p) => <Icon {...p}><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></Icon>;
const Download     = (p) => <Icon {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></Icon>;
const Copy         = (p) => <Icon {...p}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></Icon>;
const Share        = (p) => <Icon {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></Icon>;

// ─── Button ───────────────────────────────────────────────────────────────────
const Button = ({ children, onClick, disabled, variant = 'default', size = 'default', className, ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50';
  const variants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90',
    outline: 'border border-border bg-background hover:bg-muted text-foreground',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    ghost: 'hover:bg-muted text-foreground',
  };
  const sizes = {
    default: 'h-9 px-4 py-2 text-sm',
    sm: 'h-8 px-3 text-xs',
    lg: 'h-10 px-8 text-sm',
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};

// ─── MainNav ──────────────────────────────────────────────────────────────────
const topItems = [
  { id: 'new', Icon: PlusCircle, label: 'New' },
  { id: 'capsules', Icon: FlaskConical, label: 'Capsules' },
  { id: 'pipelines', Icon: GitBranch, label: 'Pipelines' },
  { id: 'datasets', Icon: Database, label: 'Datasets' },
  { id: 'files', Icon: FolderOpen, label: 'Files' },
  { id: 'experiments', Icon: Beaker, label: 'Experiments' },
  { id: 'apps', Icon: LayoutGrid, label: 'Apps' },
];
const bottomItems = [
  { id: 'settings', Icon: Settings, label: 'Settings' },
  { id: 'account', Icon: User, label: 'Account' },
  { id: 'help', Icon: HelpCircle, label: 'Help' },
];

const MainNav = ({ activeItem = 'datasets' }) => (
  <div className="w-[60px] bg-nav flex flex-col items-center flex-shrink-0 h-full">
    <div className="w-full flex items-center justify-center py-3">
      <div className="w-8 h-8 flex items-center justify-center">
        <svg width="43" height="22" viewBox="0 0 43 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.0571 16.5128C10.325 16.5128 9.60007 16.3689 8.9237 16.0894C8.24732 15.8098 7.63275 15.4 7.11508 14.8834C6.59741 14.3669 6.18676 13.7536 5.9066 13.0786C5.62644 12.4037 5.48224 11.6803 5.48224 10.9497C5.48224 10.2191 5.62644 9.49574 5.9066 8.82079C6.18676 8.14584 6.59741 7.53256 7.11508 7.01598C7.63275 6.49939 8.24732 6.08962 8.9237 5.81004C9.60007 5.53047 10.325 5.38657 11.0571 5.38657C12.5191 5.39458 13.9219 5.96374 14.9747 6.97604L18.8038 3.17909C16.7327 1.16191 13.9511 0.0362749 11.0571 0.0442134C9.61013 0.0302324 8.17473 0.302556 6.83386 0.845446C5.49298 1.38834 4.27323 2.19103 3.24507 3.20713C2.21692 4.22323 1.40077 5.4326 0.843775 6.76533C0.286783 8.09806 0 9.52774 0 10.9717C0 12.4157 0.286783 13.8454 0.843775 15.1781C1.40077 16.5109 2.21692 17.7202 3.24507 18.7363C4.27323 19.7524 5.49298 20.5551 6.83386 21.098C8.17473 21.6409 9.61013 21.9132 11.0571 21.8993C13.9511 21.9072 16.7327 20.7817 18.8038 18.7646L14.975 14.9674C13.9174 15.9671 12.5138 16.5207 11.0571 16.5128Z" fill="#F9FAFF"/>
          <path d="M31.1359 0.000167953C28.2231 0.00772096 25.428 1.1481 23.3443 3.1791L23.2999 3.22315L15.5088 10.9497L23.3443 18.7206L23.3887 18.7646C24.6707 20.0484 26.2507 20.9961 27.9882 21.5237C29.7257 22.0512 31.5669 22.1422 33.3482 21.7885C35.1294 21.4348 36.7955 20.6474 38.1982 19.4962C39.601 18.3451 40.697 16.866 41.3889 15.1903C42.0807 13.5146 42.3469 11.6943 42.1638 9.89115C41.9808 8.08804 41.3541 6.35801 40.3395 4.85484C39.3249 3.35168 37.9538 2.12197 36.3482 1.27503C34.7425 0.428084 32.952 -0.00984597 31.1359 0.000167953ZM31.1359 16.5128C29.6722 16.5133 28.2663 15.9429 27.2183 14.9234L23.2106 10.9497L27.2172 6.97605C28.2703 5.96352 29.6736 5.39435 31.1359 5.38658C31.868 5.38658 32.5929 5.53047 33.2693 5.81005C33.9457 6.08962 34.5602 6.4994 35.0779 7.01598C35.5956 7.53257 36.0062 8.14584 36.2864 8.82079C36.5666 9.49574 36.7108 10.2192 36.7108 10.9497C36.7108 11.6803 36.5666 12.4037 36.2864 13.0786C36.0062 13.7536 35.5956 14.3669 35.0779 14.8834C34.5602 15.4 33.9457 15.8098 33.2693 16.0894C32.5929 16.369 31.868 16.5128 31.1359 16.5128Z" fill="#F9FAFF"/>
        </svg>
      </div>
    </div>
    <div className="w-10 h-px bg-nav-border mx-auto" />
    <div className="flex flex-col items-center gap-0 py-1 flex-1">
      {topItems.map(({ id, Icon: Ic, label }) => {
        const isActive = activeItem === id;
        return (
          <button key={id} title={label} className={cn(
            'w-10 h-10 rounded-md flex items-center justify-center transition-colors my-0.5',
            isActive ? 'bg-nav-active text-primary' : 'text-nav-foreground hover:bg-nav-hover'
          )}>
            <Ic size={20} strokeWidth={1.5} />
          </button>
        );
      })}
    </div>
    <div className="flex flex-col items-center gap-0 py-2">
      <div className="w-10 h-px bg-nav-border mx-auto mb-2" />
      {bottomItems.map(({ id, Icon: Ic, label }) => (
        <button key={id} title={label} className="w-10 h-10 rounded-md flex items-center justify-center text-nav-foreground hover:bg-nav-hover transition-colors my-0.5">
          <Ic size={20} strokeWidth={1.5} />
        </button>
      ))}
    </div>
  </div>
);

// ─── CapsuleHeader ────────────────────────────────────────────────────────────
const CapsuleHeader = ({ name, version, onRun }) => (
  <div className="flex items-center gap-3 px-6 py-3 border-b border-border">
    <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 border border-border">
      <img src="avatar.png" alt="avatar" className="w-full h-full object-cover" />
    </div>
    <div className="flex items-center gap-2 text-sm">
      <span className="font-medium text-foreground">{name}</span>
      <span className="text-muted-foreground">{version}</span>
    </div>
    <div className="ml-auto flex items-center gap-3">
      <button className="p-1.5 hover:bg-muted rounded-md text-muted-foreground"><Star size={16} /></button>
      <button className="p-1.5 hover:bg-muted rounded-md text-muted-foreground"><Settings size={16} /></button>
    </div>
  </div>
);

// ─── TabNav ───────────────────────────────────────────────────────────────────
const TabNav = ({ tabs, activeTab, onTabChange, rightContent }) => (
  <div className="flex items-center border-b border-border px-6">
    <div className="flex gap-0">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={cn(
            'px-4 py-3 text-sm font-medium transition-colors relative',
            activeTab === tab
              ? 'text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {tab}
        </button>
      ))}
    </div>
    {rightContent && <div className="ml-auto">{rightContent}</div>}
  </div>
);

// ─── ParametersPanel ──────────────────────────────────────────────────────────
const Section = ({ title, children, noDivider }) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="px-6 pb-2">
      <button
        onClick={() => setOpen(o => !o)}
        className={`w-full flex items-center justify-between text-[11px] font-semibold tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors ${noDivider ? '' : 'border-t border-border'}`}
        style={{ marginTop: 8, paddingTop: 18, paddingBottom: 0, marginBottom: open ? 12 : 0 }}
      >
        {title}
        <ChevronDown size={12} className={`transition-transform ${open ? '' : '-rotate-90'}`} />
      </button>
      {open && <div className="space-y-4">{children}</div>}
    </div>
  );
};

const Field = ({ label, required, error, children }) => (
  <div>
    <label className="flex items-center gap-1 text-sm text-foreground mb-1.5">
      {label}{required && <span className="text-destructive">*</span>}
    </label>
    {children}
  </div>
);

const SelectField = ({ value, placeholder }) => (
  <div className={cn(
    'flex items-center justify-between h-9 px-3 text-sm rounded-md border bg-background cursor-pointer',
    placeholder ? 'border-destructive text-muted-foreground' : 'border-input text-foreground'
  )}>
    <span className={placeholder ? 'text-muted-foreground' : ''}>{value}</span>
    <ChevronDown size={16} className="text-muted-foreground" />
  </div>
);

const StepperField = ({ value, onChange }) => (
  <div className="flex items-center gap-0 border border-input rounded-md h-9 w-fit">
    <button onClick={() => onChange(Math.max(1, value - 1))} className="px-2.5 h-full hover:bg-muted text-muted-foreground"><Minus size={12} /></button>
    <span className="px-4 text-sm font-medium text-foreground min-w-[40px] text-center">{value}</span>
    <button onClick={() => onChange(value + 1)} className="px-2.5 h-full hover:bg-muted text-muted-foreground"><Plus size={12} /></button>
  </div>
);

const ToggleField = ({ label, value, onChange }) => (
  <div className="flex items-center justify-between">
    <span className="text-sm text-foreground">{label}</span>
    <button
      onClick={() => onChange(!value)}
      className={cn('relative inline-flex h-5 w-9 items-center rounded-full transition-colors', value ? 'bg-primary' : 'bg-muted-foreground/30')}
    >
      <span className={cn('inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform', value ? 'translate-x-[18px]' : 'translate-x-[3px]')} />
    </button>
  </div>
);

const ParametersPanel = ({ onStartRun, width, onResizeStart }) => {
  const [referenceGenome, setReferenceGenome] = useState('');
  const [strandSpecific, setStrandSpecific] = useState(true);
  const [cycles, setCycles] = useState(52);
  const [minReadQuality, setMinReadQuality] = useState('Q30');
  const [motorImage, setMotorImage] = useState('');
  const [parallelJobs, setParallelJobs] = useState(4);
  const [resultName, setResultName] = useState('Release v4 Result');
  const [compressOutputs, setCompressOutputs] = useState(false);
  const [autoCapture, setAutoCapture] = useState(false);

  return (
    <div className="relative border-r border-border overflow-y-auto flex-shrink-0" style={{ width: width ?? 480 }}>
      <div
        onMouseDown={onResizeStart}
        className="absolute top-0 right-0 w-1 h-full cursor-col-resize z-10 hover:bg-primary/30 transition-colors"
      />
      <div className="px-6 pt-4 pb-1 flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wider text-foreground uppercase">App Parameters</span>
        <Button onClick={onStartRun} size="sm" className="gap-1.5 px-4 font-semibold">
          <Play size={12} /> Run Parameters
        </Button>
      </div>

      <Section title="INPUT DATA" noDivider>
        <Field label="Input dataset" required>
          <SelectField value="Brain RNA-seq COVID-19 dataset" />
        </Field>
        <Field label="Reference genome" required>
          <input
            type="text"
            value={referenceGenome}
            onChange={(e) => setReferenceGenome(e.target.value)}
            placeholder="e.g. hg38"
            className="w-full h-9 px-3 text-sm rounded-md border border-input bg-background"
          />
        </Field>
        <ToggleField label="Strand-specific" value={strandSpecific} onChange={setStrandSpecific} />
      </Section>

      <Section title="MODEL PARAMETERS">
        <Field label="Workflow type" required><SelectField value="Gene-level" /></Field>
        <Field label="Cycles"><StepperField value={cycles} onChange={setCycles} /></Field>
        <Field label="Min read quality">
          <input type="text" value={minReadQuality} onChange={(e) => setMinReadQuality(e.target.value)} className="w-full h-9 px-3 text-sm rounded-md border border-input bg-background" />
        </Field>
        <Field label="Motor image" required>
          <SelectField value={motorImage || '— select —'} />
        </Field>
        <Field label="Parallel jobs"><StepperField value={parallelJobs} onChange={setParallelJobs} /></Field>
      </Section>

      <Section title="OUTPUT SETTINGS">
        <Field label="Result name" required>
          <input type="text" value={resultName} onChange={(e) => setResultName(e.target.value)} className="w-full h-9 px-3 text-sm rounded-md border border-input bg-background" />
        </Field>
        <Field label="Output format"><SelectField value="JSON + HTML" /></Field>
        <ToggleField label="Compress outputs" value={compressOutputs} onChange={setCompressOutputs} />
        <ToggleField label="Auto-capture on complete" value={autoCapture} onChange={setAutoCapture} />
      </Section>

    </div>
  );
};

// ─── ReadMePanel ──────────────────────────────────────────────────────────────
const ReadMePanel = () => (
  <div className="h-full overflow-y-auto bg-surface p-6">
    <div className="bg-background rounded-lg border border-border p-6">
      <h1 className="text-lg font-semibold text-foreground mb-4">Computational characterization of undifferentially expressed genes</h1>
      <p className="text-sm text-muted-foreground mb-4">
        This capsule implements a computational pipeline for the characterization of undifferentially expressed genes in Brain RNA-seq COVID-19 datasets. It leverages gene-level quantification with strand-specific alignment.
      </p>
      <h2 className="text-sm font-semibold text-foreground mt-6 mb-2">Overview</h2>
      <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">
        <li>Aligns reads against a user-specified reference genome</li>
        <li>Performs gene-level quantification with configurable cycle count</li>
        <li>Outputs coverage maps, variant calls, and environment metadata</li>
        <li>Generates an interactive HTML visualization of PDB structures</li>
      </ul>
      <h2 className="text-sm font-semibold text-foreground mt-6 mb-2">Requirements</h2>
      <p className="text-sm text-muted-foreground">A reference genome and motor image must be specified. The pipeline requires a minimum of 4 CPU cores and 16 GB RAM.</p>
      <h2 className="text-sm font-semibold text-foreground mt-6 mb-2">Citation</h2>
      <p className="text-sm text-muted-foreground italic">
        Smith et al. (2023). "Computational approaches to undifferentially expressed gene characterization in viral transcriptomics." Journal of Computational Biology, 30(4), 412–428.
      </p>
    </div>
  </div>
);

// ─── MetadataPanel ────────────────────────────────────────────────────────────
const metadataRows = [
  ['Capsule ID', 'caps-2023-0917-rna-seq'],
  ['Version', 'V 13.1.012'],
  ['Created', '12 Sep 2023 · 09:14'],
  ['Last modified', '19 Sep 2023 · 11:02'],
  ['Author', 'Dr. Elena Torres'],
  ['Organization', 'Computational Genomics Lab'],
  ['License', 'MIT'],
  ['Language', 'Python 3.10 · R 4.3'],
  ['Base image', 'ubuntu:22.04-genomics'],
  ['Tags', 'RNA-Seq, COVID-19, brain tissue, gene expression'],
  ['DOI', '10.1234/compbio.2023.0917'],
  ['Reproducibility', 'Deterministic (fixed seed: 42)'],
];

const MetadataPanel = () => (
  <div className="h-full overflow-y-auto bg-surface p-6">
    <div className="bg-background rounded-lg border border-border overflow-hidden">
      <div className="px-4 py-3 border-b border-border">
        <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Capsule Metadata</span>
      </div>
      <table className="w-full text-sm">
        <tbody>
          {metadataRows.map(([label, value]) => (
            <tr key={label} className="border-b border-border last:border-0">
              <td className="px-4 py-2.5 text-muted-foreground w-[200px]">{label}</td>
              <td className="px-4 py-2.5 font-medium text-foreground">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// ─── ExecutionScreen ──────────────────────────────────────────────────────────
const stages = [
  { name: 'Initializing environment', est: '23s' },
  { name: 'Processing input files', est: '~3 min' },
  { name: 'Running RNA-Seq model', est: '~4 min' },
  { name: 'Generating outputs', est: '~1 min' },
];

const logLines = [
  '[14:03:08] Environment initialized · Python 3.10 · 4 CPUs · 16 GB RAM',
  '[14:03:12] Input validation passed · Brain RNA-seq COVID-19 dataset loaded',
  '[14:03:31] Initializing complete · proceeding to input processing',
  '[14:03:32] Loading input files... sample_sequence_1.fastq (54.2 MB)',
  '[14:04:01] Aligning reads to reference hg38... 12% complete',
  '[14:05:18] Alignment in progress... 38% complete — 2.1M reads processed',
];

const LockedSection = ({ title, children }) => (
  <div className="px-6 pb-2">
    <div className="text-[11px] font-semibold tracking-wider uppercase text-muted-foreground py-3 border-b border-border mb-3">{title}</div>
    <div className="space-y-3">{children}</div>
  </div>
);

const LockedField = ({ label, value, toggle }) => (
  <div className="flex items-center justify-between">
    <span className="text-sm text-muted-foreground">{label}</span>
    {toggle ? (
      <div className="w-10 h-5 rounded-full bg-muted-foreground/30 relative opacity-50 cursor-not-allowed">
        <span className="absolute top-0.5 w-4 h-4 rounded-full bg-background shadow" style={{ left: '2px', transform: 'translateX(18px)' }} />
      </div>
    ) : (
      <span className="text-sm text-muted-foreground">{value}</span>
    )}
  </div>
);

const ExecutionScreen = ({ onComplete, onCancel }) => {
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(1);
  const [visibleLogs, setVisibleLogs] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); setTimeout(onComplete, 500); return 100; }
        return p + 2;
      });
    }, 300);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (progress > 25) setCurrentStage(2);
    if (progress > 60) setCurrentStage(3);
    if (progress > 85) setCurrentStage(4);
    setVisibleLogs(Math.min(logLines.length, Math.floor(progress / 15) + 3));
  }, [progress]);

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="w-[480px] border-r border-border overflow-y-auto">
        <div className="px-6 py-4 flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wider text-foreground uppercase">Parameters</span>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Locked</span>
        </div>
        <div className="px-6 pb-3 flex items-center gap-2 text-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-muted-foreground">Run started · parameters locked</span>
        </div>
        <LockedSection title="INPUT DATA">
          <LockedField label="Input dataset" value="Brain RNA-seq COVID-19" />
          <LockedField label="Reference genome" value="hg38" />
          <LockedField label="Strand-specific" value="On" toggle />
        </LockedSection>
        <LockedSection title="MODEL PARAMETERS">
          <LockedField label="Workflow type" value="Gene-level" />
          <LockedField label="Cycles" value="52" />
          <LockedField label="Motor image" value="Motor-1.jpg" />
        </LockedSection>
        <LockedSection title="OUTPUT SETTINGS">
          <LockedField label="Result name" value="Release v4 Result" />
          <LockedField label="Output format" value="JSON + HTML" />
        </LockedSection>
        <div className="px-6 py-6 text-xs text-muted-foreground">
          Parameters cannot be changed while a run is active. Cancel the run to edit.
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-surface">
        <div className="p-6">
          <div className="flex items-center justify-between mb-1">
            <div>
              <div className="text-xs text-muted-foreground mb-1">
                RUN 3 · Release v4 Result · Running · Started 14:03
                <span className="inline-flex items-center gap-1 ml-2 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Running
                </span>
              </div>
              <h2 className="text-base font-semibold text-foreground">RUN 3 — execution in progress</h2>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-muted-foreground">Step {currentStage} of 4</span>
              <Button variant="outline" size="sm" onClick={onCancel} className="text-destructive border-destructive hover:bg-destructive/5">
                Cancel run
              </Button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-6">Est. completion: ~{Math.max(0, Math.round((100 - progress) * 0.1))} min remaining</p>

          <div className="bg-background rounded-lg border border-border mb-6">
            <div className="px-4 py-3 border-b border-border">
              <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Pipeline Stages</span>
            </div>
            <div className="p-4 space-y-1">
              {stages.map((stage, i) => {
                const stageNum = i + 1;
                const completed = stageNum < currentStage;
                const active = stageNum === currentStage;
                const queued = stageNum > currentStage;
                return (
                  <div key={i} className="flex items-start gap-3 py-2">
                    <div className={cn(
                      'w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-semibold',
                      completed && 'bg-success/10 text-success',
                      active && 'bg-primary text-primary-foreground',
                      queued && 'bg-muted text-muted-foreground'
                    )}>
                      {completed ? <Check size={16} /> : active ? <Loader2 size={16} className="animate-spin" /> : stageNum}
                    </div>
                    <div>
                      <p className={cn('text-sm font-medium', completed && 'line-through text-muted-foreground', queued && 'text-muted-foreground')}>{stage.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {completed ? 'Completed' : active ? `Running · Started 14:03 · ~${stage.est} remaining` : `Queued · est. ~${stage.est}`}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-background rounded-lg border border-border p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Overall progress</span>
              <span className="text-sm font-semibold text-foreground">~{progress}% complete</span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex justify-between mt-1.5 text-xs text-muted-foreground">
              <span>Started 14:03</span>
              <span>~{Math.max(0, Math.round((100 - progress) * 0.1))} min remaining · est. completion 14:11</span>
            </div>
          </div>

          <div className="bg-background rounded-lg border border-border">
            <div className="px-4 py-3 border-b border-border">
              <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Live Log</span>
            </div>
            <div className="bg-foreground rounded-b-lg p-4 font-mono text-xs leading-6 text-green-400 max-h-48 overflow-y-auto">
              {logLines.slice(0, visibleLogs).map((line, i) => <div key={i}>{line}</div>)}
              {progress < 100 && <div className="animate-pulse">█</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── ResultsScreen ────────────────────────────────────────────────────────────
const fileTree = {
  name: 'Release v2 Result',
  type: 'folder',
  size: '130 KB',
  children: [
    { name: 'config.json', type: 'json', size: '721 B' },
    { name: 'samp..._2_v3.json', type: 'json', size: '54 KB' },
    { name: 'samp..._2_ref.json', type: 'json', size: '9 B' },
    { name: 'samp..._2_cov.json', type: 'json', size: '35 KB' },
    { name: 'samp..._2_env.json', type: 'json', size: '32 KB' },
    { name: 'output/', type: 'folder', size: '32 KB', children: [
      { name: 'Visualize...PDBs.html', type: 'html', size: '32 KB' },
    ]},
  ],
};

const BASES = ['A', 'T', 'G', 'C'];
const NUM_POSITIONS = 40;
const NUM_ROWS = 12;
const heatmapData = Array.from({ length: NUM_ROWS }, () =>
  Array.from({ length: NUM_POSITIONS }, () => ({
    value: Math.random(),
    base: BASES[Math.floor(Math.random() * 4)],
  }))
);

const getHeatColor = (v) => {
  if (v < 0.2) return 'hsl(210, 80%, 92%)';
  if (v < 0.4) return 'hsl(180, 60%, 70%)';
  if (v < 0.6) return 'hsl(145, 55%, 55%)';
  if (v < 0.75) return 'hsl(45, 90%, 55%)';
  if (v < 0.9) return 'hsl(15, 85%, 55%)';
  return 'hsl(350, 75%, 48%)';
};

const pathKey = (p) => p.join('-');

const flatFiles = (node) => node.type !== 'folder' ? [node] : (node.children || []).flatMap(flatFiles);

const TreeItem = ({ node, path, selectedPath, capturedPaths, onSelect, depth, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  const isFolder = node.type === 'folder';
  const isSelected = pathKey(selectedPath) === pathKey(path);
  const isCaptured = capturedPaths.has(pathKey(path));

  if (isFolder && node.children) {
    return (
      <div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors hover:bg-muted"
          style={{ paddingLeft: `${depth * 16 + 12}px` }}
        >
          <ChevronRight size={14} className={cn('text-muted-foreground transition-transform flex-shrink-0', open && 'rotate-90')} />
          <FolderIcon size={16} className="text-muted-foreground flex-shrink-0" />
          <span className={`truncate text-left text-foreground ${open ? 'font-semibold' : ''}`}>{node.name}</span>
          {node.size && <span className="ml-auto text-[10px] text-muted-foreground flex-shrink-0">{node.size}</span>}
        </button>
        {open && node.children.map((child, i) => (
          <TreeItem key={i} node={child} path={[...path, i]} selectedPath={selectedPath} capturedPaths={capturedPaths} onSelect={onSelect} depth={depth + 1} defaultOpen />
        ))}
      </div>
    );
  }

  return (
    <button
      onClick={() => onSelect(path)}
      className={cn('w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors', isSelected ? 'bg-accent text-accent-foreground' : 'hover:bg-muted text-foreground')}
      style={{ paddingLeft: `${depth * 16 + 12}px` }}
    >
      <FileIcon size={16} className="text-muted-foreground flex-shrink-0" />
      <span className="truncate flex-1 text-left">{node.name}</span>
      <span className={cn('text-[10px] font-semibold px-1.5 py-0.5 rounded w-10 text-center flex-shrink-0',
        node.type === 'json' ? 'bg-primary/10 text-primary' : 'bg-warning/10 text-warning'
      )}>{node.type.toUpperCase()}</span>
      {isCaptured ? (
        <span className="text-[10px] font-medium text-success flex items-center gap-1 flex-shrink-0"><Check size={12} /> Captured</span>
      ) : node.size ? (
        <span className="text-xs text-muted-foreground w-12 text-right flex-shrink-0">{node.size}</span>
      ) : null}
    </button>
  );
};

const ResultsScreen = () => {
  const [selectedPath, setSelectedPath] = useState([3]);
  const [capturedPaths, setCapturedPaths] = useState(new Set());
  const [showCaptureConfirm, setShowCaptureConfirm] = useState(false);
  const [filesWidth, setFilesWidth] = useState(480);
  const [hoveredCell, setHoveredCell] = useState(null);

  const handleResizeStart = React.useCallback((e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = filesWidth;
    const onMove = (ev) => {
      const next = Math.max(200, Math.min(700, startWidth + ev.clientX - startX));
      setFilesWidth(next);
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [filesWidth]);

  const getNode = (path) => {
    let node = fileTree;
    for (const idx of path) {
      if (!node.children || !node.children[idx]) return null;
      node = node.children[idx];
    }
    return node;
  };

  const file = getNode(selectedPath);
  const isCaptured = capturedPaths.has(pathKey(selectedPath));
  const allFiles = flatFiles(fileTree);
  const totalFiles = allFiles.length;
  const capturedCount = capturedPaths.size;

  const handleCapture = () => {
    setCapturedPaths((prev) => new Set(prev).add(pathKey(selectedPath)));
    setShowCaptureConfirm(true);
  };

  return (
    <div className="flex h-full overflow-hidden">
      <div className="relative border-r border-border overflow-y-auto bg-background flex-shrink-0" style={{ width: filesWidth }}>
        <div
          onMouseDown={handleResizeStart}
          className="absolute top-0 right-0 w-1 h-full cursor-col-resize z-10 hover:bg-primary/30 transition-colors"
        />
        <div className="px-6 py-4 flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wider text-foreground uppercase">Result Files</span>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-success" /> Succeeded
            </span>
            <span className="text-xs text-muted-foreground">{totalFiles} Files{capturedCount > 0 && ` · ${capturedCount} Captured`}</span>
          </div>
        </div>
        <div className="px-6 pb-3 flex items-center gap-2 text-sm">
          <span className="text-xs text-muted-foreground">RUN 3 · 19 Sep 2023 · 11:35</span>
        </div>
        <div className="px-3 pb-4">
          <TreeItem node={fileTree} path={[]} selectedPath={selectedPath} capturedPaths={capturedPaths}
            onSelect={(p) => { setSelectedPath(p); setShowCaptureConfirm(false); }} depth={0} defaultOpen />
        </div>
        {capturedCount > 0 && (
          <div className="mx-6 mt-2 mb-4 p-4 border border-border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-foreground">Files captured this run</span>
              <span className="text-sm font-semibold">{capturedCount} / {totalFiles}</span>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${(capturedCount / totalFiles) * 100}%` }} />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">{totalFiles - capturedCount} files not yet captured</p>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto bg-surface">
        <div className="p-6">
          <div className="flex items-start justify-between mb-6 gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-muted-foreground">Viewing:</span>
              <span className="text-sm font-semibold text-foreground">{file?.name || 'Select a file'}</span>
              {file?.size && <span className="text-xs text-muted-foreground">{file.size} · {file.type.toUpperCase()}</span>}
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {file && file.type !== 'folder' && (
                isCaptured
                  ? <span className="text-xs font-medium text-success flex items-center gap-1"><Check size={12} /> Captured</span>
                  : <Button variant="outline" size="sm" onClick={handleCapture} className="gap-1.5 border-primary text-primary hover:bg-primary/5"><Database size={13} /> Capture Dataset</Button>
              )}
              <button className="p-1.5 hover:bg-muted rounded-md text-muted-foreground transition-colors"><Download size={16} /></button>
              <button className="p-1.5 hover:bg-muted rounded-md text-muted-foreground transition-colors"><Share size={16} /></button>
            </div>
          </div>

          {showCaptureConfirm && (
            <div className="bg-background rounded-lg border border-success/30 mb-6 overflow-hidden">
              <div className="px-4 py-3 flex items-start gap-3 bg-success/5">
                <div className="w-5 h-5 rounded-full bg-success/10 text-success flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={12} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    Captured successfully — saved to <span className="font-semibold">Lab Data Assets / RNA-Seq outputs</span>
                  </p>
                  <a href="#" className="text-sm text-primary hover:underline">View in registry →</a>
                </div>
                <button onClick={() => setShowCaptureConfirm(false)} className="text-muted-foreground hover:text-foreground">
                  <X size={16} />
                </button>
              </div>
              <div className="border-t border-border">
                <table className="w-full text-sm">
                  <tbody>
                    {[
                      ['Asset name', file?.name || ''],
                      ['Source run', 'RUN 3 · 19 Sep 2023'],
                      ['Size', file?.size || '—'],
                      ['Destination', 'Lab Data Assets / RNA-Seq outputs'],
                      ['Captured at', 'Today · 14:23'],
                    ].map(([label, value]) => (
                      <tr key={label} className="border-b border-border last:border-0">
                        <td className="px-4 py-2 text-muted-foreground">{label}</td>
                        <td className="px-4 py-2 text-right font-medium text-foreground">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 border-t border-border flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowCaptureConfirm(false)}>Continue reviewing</Button>
                <Button variant="outline" size="sm">View all captured assets →</Button>
              </div>
            </div>
          )}

          {!showCaptureConfirm && (
            <div className="bg-background rounded-lg border border-border p-6">
              <h3 className="text-sm font-semibold text-foreground mb-1">Sequence Expression Heatmap</h3>
              <p className="text-xs text-muted-foreground mb-4">Gene expression levels across sample positions · Color intensity indicates expression magnitude</p>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] text-muted-foreground">Low</span>
                <div className="flex h-3 flex-1 rounded overflow-hidden">
                  {[0.1, 0.3, 0.5, 0.65, 0.8, 0.95].map((v, i) => (
                    <div key={i} className="flex-1" style={{ backgroundColor: getHeatColor(v) }} />
                  ))}
                </div>
                <span className="text-[10px] text-muted-foreground">High</span>
              </div>
              <div className="overflow-x-auto relative">
                {hoveredCell && (
                  <div
                    className="absolute z-20 pointer-events-none bg-foreground text-background text-[10px] font-medium px-2 py-1 rounded shadow-lg whitespace-nowrap"
                    style={{ left: hoveredCell.x, top: hoveredCell.y - 36 }}
                  >
                    {`G${hoveredCell.row + 1} · Pos ${hoveredCell.col + 1} · ${hoveredCell.base} · ${(hoveredCell.value * 100).toFixed(0)}%`}
                  </div>
                )}
                <div className="inline-flex flex-col gap-[2px] min-w-full">
                  {heatmapData.map((row, rowIdx) => (
                    <div key={rowIdx} className="flex items-center gap-[2px]">
                      <span className="text-[9px] text-muted-foreground w-8 text-right mr-1 flex-shrink-0">
                        {`G${(rowIdx + 1).toString().padStart(2, '0')}`}
                      </span>
                      {row.map((cell, colIdx) => {
                        const isHovered = hoveredCell?.row === rowIdx && hoveredCell?.col === colIdx;
                        return (
                          <div
                            key={colIdx}
                            className="w-4 h-5 rounded-[2px] flex items-center justify-center cursor-default transition-transform"
                            style={{
                              backgroundColor: getHeatColor(cell.value),
                              transform: isHovered ? 'scale(1.4)' : 'scale(1)',
                              outline: isHovered ? '1.5px solid white' : 'none',
                              zIndex: isHovered ? 10 : 'auto',
                              position: 'relative',
                            }}
                            onMouseEnter={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              const parent = e.currentTarget.closest('.overflow-x-auto').getBoundingClientRect();
                              setHoveredCell({ row: rowIdx, col: colIdx, base: cell.base, value: cell.value, x: rect.left - parent.left + rect.width / 2 - 40, y: rect.top - parent.top });
                            }}
                            onMouseLeave={() => setHoveredCell(null)}
                          >
                            <span className="text-[7px] font-bold text-white/70 select-none">{cell.base}</span>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex mt-1 ml-10">
                {Array.from({ length: NUM_POSITIONS }, (_, i) => (
                  <div key={i} className="w-4 mx-[1px] text-center">
                    {(i + 1) % 5 === 0 && <span className="text-[8px] text-muted-foreground">{i + 1}</span>}
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground text-center mt-3">Rows: Gene identifiers · Columns: Sequence positions · Letters: Dominant nucleotide base</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Index Page ───────────────────────────────────────────────────────────────
const Index = () => {
  const [activeTab, setActiveTab] = useState('ReadMe');
  const [rightPanel, setRightPanel] = useState('readme');
  const [paramWidth, setParamWidth] = useState(480);

  const handleResizeStart = React.useCallback((e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = paramWidth;
    const onMove = (ev) => {
      const next = Math.max(280, Math.min(720, startWidth + ev.clientX - startX));
      setParamWidth(next);
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [paramWidth]);

  const handleStartRun = () => setRightPanel('running');
  const handleRunComplete = () => { setRightPanel('results'); setActiveTab('Results'); };
  const handleCancel = () => { setRightPanel('readme'); setActiveTab('ReadMe'); };
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'ReadMe') setRightPanel('readme');
    if (tab === 'Metadata') setRightPanel('metadata');
    if (tab === 'Results') setRightPanel('results');
  };

  const renderRightPanel = () => {
    switch (rightPanel) {
      case 'running': return <ExecutionScreen onComplete={handleRunComplete} onCancel={handleCancel} />;
      case 'results': return <ResultsScreen />;
      case 'metadata': return <MetadataPanel />;
      default: return <ReadMePanel />;
    }
  };

  return (
    <div className="h-screen flex bg-background">
      <MainNav activeItem="pipelines" />
      <div className="flex-1 flex flex-col min-w-0">
        <CapsuleHeader
          name="Computational characterization of undifferentially expressed genes"
          version="V 13.1.012"
          onRun={handleStartRun}
        />
        <div className="flex-1 flex overflow-hidden">
          {rightPanel !== 'running' && (
            <ParametersPanel onStartRun={handleStartRun} width={paramWidth} onResizeStart={handleResizeStart} />
          )}
          <div className="flex-1 flex flex-col min-w-0">
            {rightPanel !== 'running' && (
              <TabNav
                tabs={['ReadMe', 'Metadata', 'Results']}
                activeTab={activeTab}
                onTabChange={handleTabChange}
                rightContent={
                  <Button variant="outline" size="sm" className="text-xs">
                    ▶ History (3 runs)
                  </Button>
                }
              />
            )}
            <div className="flex-1 overflow-hidden bg-surface flex">
              {renderRightPanel()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Mount ────────────────────────────────────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Index />);
