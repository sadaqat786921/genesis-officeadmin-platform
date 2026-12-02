import { useSyncExternalStore } from 'react';
import { FileText, FileSignature, Mail, Send, CheckCircle2, FlaskConical, Paperclip } from 'lucide-react';
import { Btn, Card, Chip } from './ui';
import { nowStamp } from './data';

/* Welcome packs (same file in the Supervisor and Office Admin portals).
   The Company Admin uploads each pack once (Company Admin › Welcome packs).
   The pack goes out automatically with the login email, is saved in the person's portal,
   and they confirm "I have received and read my welcome pack". Sent → Confirmed is recorded here. */

export type PackKind = 'Landlord' | 'Tenant' | 'Contractor' | 'Client';
export interface PackDoc { name: string; size: string; auto?: boolean }

/** The current packs, as set in Company Admin › Welcome packs. */
export const PACKS: Record<PackKind, PackDoc[]> = {
  Landlord: [
    { name: 'Signed management agreement', size: 'PDF', auto: true },
    { name: 'Welcome to LSP', size: 'PDF · 180 KB' },
    { name: 'Membership details: your plan', size: 'PDF · 220 KB' },
    { name: 'Service benefits', size: 'PDF · 310 KB' },
    { name: 'Cancellation procedure', size: 'PDF · 140 KB' },
    { name: 'Company procedures: repairs, rent and payouts', size: 'PDF · 420 KB' },
  ],
  Tenant: [
    { name: 'Signed tenancy agreement', size: 'PDF', auto: true },
    { name: 'Welcome to your new home', size: 'PDF · 160 KB' },
    { name: 'How to Rent guide (GOV.UK)', size: 'PDF · 1.1 MB' },
    { name: 'Rent and payments', size: 'PDF · 150 KB' },
    { name: 'Reporting a repair and emergencies', size: 'PDF · 190 KB' },
    { name: 'Giving notice and moving out', size: 'PDF · 130 KB' },
  ],
  Contractor: [
    { name: 'Signed contractor agreement', size: 'PDF', auto: true },
    { name: 'Welcome to LSP', size: 'PDF · 150 KB' },
    { name: 'Health, safety and conduct rules', size: 'PDF · 380 KB' },
    { name: 'Service standards and photo proof', size: 'PDF · 240 KB' },
    { name: 'Invoices and payment (paid every Friday)', size: 'PDF · 120 KB' },
    { name: 'Cancellation procedure', size: 'PDF · 110 KB' },
  ],
  Client: [
    { name: 'Signed terms of business', size: 'PDF', auto: true },
    { name: 'Welcome to LSP', size: 'PDF · 150 KB' },
    { name: 'Services and prices', size: 'PDF · 260 KB' },
    { name: 'How to book a job', size: 'PDF · 170 KB' },
    { name: 'Invoices and payment terms', size: 'PDF · 120 KB' },
    { name: 'Cancellation procedure', size: 'PDF · 110 KB' },
  ],
};
export const REMIND_AFTER = 3; // days, set by the Company Admin

export interface PackSend { id: string; kind: PackKind; email: string; sent: string; files: string[]; confirmed?: string; reminded?: string }

const seed: PackSend[] = [
  { id: 'L1', kind: 'Landlord', email: 'm.okafor@mail.co.uk', sent: '15 Oct 2026, 09:12', files: PACKS.Landlord.map(d => d.name) },
  { id: 'L2', kind: 'Landlord', email: 'd.hughes@mail.co.uk', sent: '28 Mar 2026, 10:40', files: PACKS.Landlord.map(d => d.name), confirmed: '1 Apr 2026, 08:30' },
  { id: 'L8', kind: 'Landlord', email: 'f.clarke@mail.co.uk', sent: '10 Oct 2026, 11:05', files: PACKS.Landlord.map(d => d.name), reminded: '13 Oct 2026, 09:00' },
  { id: 'T1', kind: 'Tenant', email: 'm.okafor.t@mail.co.uk', sent: '1 Feb 2026, 14:00', files: PACKS.Tenant.map(d => d.name), confirmed: '1 Feb 2026, 18:22' },
  { id: 'C1', kind: 'Contractor', email: 'gary@heatright.co.uk', sent: '15 Oct 2026, 09:12', files: PACKS.Contractor.map(d => d.name) },
  { id: 'A1', kind: 'Client', email: 'claire@rosewood.co.uk', sent: '15 Oct 2026, 09:12', files: PACKS.Client.map(d => d.name) },
];
let state: PackSend[] = seed;
const subs = new Set<() => void>();
const set = (fn: (s: PackSend[]) => PackSend[]) => { state = fn(state); subs.forEach(f => f()); };
export const usePacks = () => useSyncExternalStore(cb => { subs.add(cb); return () => { subs.delete(cb); }; }, () => state);
export const packOf = (list: PackSend[], id?: string) => list.find(p => p.id === id);

/** Called when the login email goes out: the pack goes with it. */
export function sendPack(id: string, kind: PackKind, email: string) {
  const row: PackSend = { id, kind, email, sent: nowStamp(), files: PACKS[kind].map(d => d.name) };
  set(s => [row, ...s.filter(p => p.id !== id)]);
}
export const remindPack = (id: string) => set(s => s.map(p => p.id === id ? { ...p, reminded: nowStamp() } : p));
export const confirmPack = (id: string) => set(s => s.map(p => p.id === id ? { ...p, confirmed: nowStamp() } : p));

/** The pack inside an email preview: what is attached. */
export function PackAttach({ kind }: { kind: PackKind }) {
  return <div className="packatt">
    <span className="caption" style={{ fontWeight: 700 }}><Paperclip size={12} style={{ verticalAlign: -2, marginRight: 4 }} />{kind} welcome pack · {PACKS[kind].length} files attached</span>
    <div className="packfiles">{PACKS[kind].map(d => <span key={d.name} className="packfile">{d.auto ? <FileSignature size={14} /> : <FileText size={14} />}<span>{d.name}</span>{d.auto && <em>added after signing</em>}</span>)}</div>
  </div>;
}

/** Welcome pack status on a landlord, tenant, contractor or client page. */
export function PackCard({ id, kind, email, name }: { id: string; kind: PackKind; email: string; name: string }) {
  const list = usePacks(); const p = packOf(list, id);
  const first = name.split(' ')[0];
  return <Card title="Welcome pack" action={p ? <Chip tone={p.confirmed ? 'ok' : 'warn'}>{p.confirmed ? 'Confirmed' : 'Sent'}</Chip> : <Chip>Not sent</Chip>}>
    {p ? <>
      <div className="packsteps">
        <span className="on"><Mail size={14} />Sent<em>{p.sent}</em></span>
        <span className={p.confirmed ? 'on' : ''}><CheckCircle2 size={14} />Confirmed<em>{p.confirmed ?? 'Waiting'}</em></span>
      </div>
      <div className="packkv"><span>Sent to</span><b>{p.email}</b><span>Files</span><b>{p.files.length} documents</b>{p.reminded && !p.confirmed && <><span>Reminder</span><b>{p.reminded}</b></>}</div>
      {!p.confirmed && <div className="flex wrap" style={{ gap: 8 }}><Btn sm kind="outline" icon={<Send size={14} />} onClick={() => remindPack(id)}>Send a reminder</Btn></div>}
      {!p.confirmed && <div className="demo"><span className="flex" style={{ gap: 6 }}><FlaskConical size={14} /><b>Working design: {first}'s side</b></span><span className="caption">In the live product {first} ticks "I have received and read my welcome pack" in their portal.</span><div><Btn sm kind="outline" icon={<CheckCircle2 size={14} />} onClick={() => confirmPack(id)}>{first} confirms</Btn></div></div>}
    </> : <>
      <span className="caption">Goes out with the login email.</span>
      <Btn sm kind="outline" icon={<Send size={14} />} onClick={() => sendPack(id, kind, email)}>Send welcome pack</Btn>
    </>}
  </Card>;
}
