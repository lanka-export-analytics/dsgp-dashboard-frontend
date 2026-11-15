import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../services/DashboardContext';
import { DEFAULT_PROFILE } from '../services/dashboardData';
import { PageHeader, Card, Button, Field, Input, Select, ProductSelect, Notice, Dialog, Icon, path } from '../../UI/DashboardUI';
export default function UserProfilePage({ onSignOut, onChangePassword, loginPath = '/login' }) {
    const { profile, setProfile, notify } = useDashboard(), navigate = useNavigate();
    const [draft, setDraft] = useState({ ...DEFAULT_PROFILE, ...profile }), [dialog, setDialog] = useState(null), [fileError, setFileError] = useState('');
    const fileRef = useRef(null);
    const update = (k, v) => setDraft(p => ({ ...p, [k]: v }));
    const initials = (draft.name || 'NP').trim().split(/\s+/).map(s => s[0]).join('').slice(0, 2).toUpperCase();
    const save = e => { e.preventDefault(); setProfile({ ...draft }); notify('Profile saved in this browser.'); };
    const upload = e => {
        const f = e.target.files?.[0];
        if (!f)
            return;
        setFileError('');
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > 1024 * 1024) {
            setFileError('Choose a JPG, PNG or WebP image under 1 MB.');
            return;
        }
        const r = new FileReader();
        r.onload = () => update('avatar', r.result);
        r.onerror = () => setFileError('Could not read this image.');
        r.readAsDataURL(f);
    };
    const logout = async () => {
        if (onSignOut) {
            await onSignOut();
        }
        navigate(loginPath, { replace: true });
    };
    return <div className="le-page">
      <PageHeader kicker="WORKSPACE / ACCOUNT" title="User Profile" description="Manage your personal information and exporter identity. Your analysis defaults are available in Settings."/>
      <Card className="le-profile-summary">
        <div className="le-profile-identity">
          <div className="le-avatar le-avatar--large">
            {draft.avatar ? <img src={draft.avatar} alt="Profile photo"/> : initials}
          </div>
          <div className="le-grow">
            <h2>
              {draft.name.trim() || 'Exporter profile'}
            </h2>
            <p>Personal workspace · {draft.country || 'Sri Lanka'}</p>
            <span className="le-positive le-small">Demo account · Local profile</span>
          </div>
          <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={upload}/>
          <Button variant="secondary" onClick={() => fileRef.current?.click()} icon="edit">Change photo</Button>
          {draft.avatar && <Button variant="ghost" onClick={() => update('avatar', '')}>Remove photo</Button>}
        </div>
        {fileError && <p className="le-danger-text" role="alert">
          {fileError}
        </p>}
      </Card>
      <form className="le-stack" onSubmit={save}>
        <Card title="Personal information" description="Update the details associated with your account.">
          <div className="le-field-grid">
            <Field label="Full name">
              <Input value={draft.name} placeholder="Enter full name" onChange={e => update('name', e.target.value)} autoComplete="name" maxLength={100}/>
            </Field>
            <Field label="Email address" help="For the demo profile only; this does not change your authentication email.">
              <Input type="email" value={draft.email} placeholder="name@example.com" onChange={e => update('email', e.target.value)} autoComplete="email"/>
            </Field>
            <Field label="Phone number (optional)">
              <Input type="tel" value={draft.phone} placeholder="+94 XX XXX XXXX" onChange={e => update('phone', e.target.value)} autoComplete="tel"/>
            </Field>
            <Field label="Country">
              <Input value={draft.country} placeholder="Sri Lanka" onChange={e => update('country', e.target.value)} autoComplete="country-name"/>
            </Field>
          </div>
        </Card>
        <Card title="Exporter information" description="Tell us about your business and export interests.">
          <div className="le-field-grid">
            <Field label="Organization / business name">
              <Input value={draft.organization} placeholder="Enter business name" onChange={e => update('organization', e.target.value)} autoComplete="organization"/>
            </Field>
            <Field label="Role">
              <Select value={draft.role} onChange={e => update('role', e.target.value)}>
                <option>Exporter</option>
                <option>Entrepreneur</option>
                <option>Trade adviser</option>
                <option>Researcher</option>
                <option>Other</option>
              </Select>
            </Field>
            <Field label="Primary product interest">
              <ProductSelect value={draft.productId} onChange={v => update('productId', v)}/>
            </Field>
            <Field label="Export experience">
              <Select value={draft.experience} onChange={e => update('experience', e.target.value)}>
                <option value="">Select experience</option>
                <option>New to exporting</option>
                <option>1–3 years</option>
                <option>4–10 years</option>
                <option>10+ years</option>
              </Select>
            </Field>
          </div>
          <div className="le-actions">
            <Button variant="secondary" onClick={() => setDraft({ ...DEFAULT_PROFILE, ...profile })}>Cancel</Button>
            <Button type="submit">Save profile changes</Button>
          </div>
        </Card>
      </form>
      <Card title="Your workspace" description="Manage analysis defaults and access your saved work.">
        <ProfileRow title="Analysis preferences" description="Default product, ranking criteria, currency and export format.">
          <Button variant="secondary" to={path('settings')}>Open Settings</Button>
        </ProfileRow>
        <ProfileRow title="Saved analyses" description="Review previous market research and shortlisted destinations.">
          <Button variant="secondary" to={path('saved')}>View saved analyses</Button>
        </ProfileRow>
      </Card>
      <Card title="Account & security" description="Account authentication is handled by your backend.">
        <ProfileRow title="Password" description="Update your sign-in password through your authentication provider.">
          <Button variant="secondary" onClick={() => onChangePassword ? onChangePassword() : setDialog('password')}>Change password</Button>
        </ProfileRow>
        <ProfileRow title="Privacy & data" description="Manage or remove your locally stored profile details.">
          <Button variant="secondary" onClick={() => setDialog('privacy')}>Manage data</Button>
        </ProfileRow>
        <ProfileRow title="Sign out" description={onSignOut ? 'End your current authenticated session.' : 'Return to the login screen. Wire your existing auth sign-out callback to end a real session.'}>
          <Button variant="secondary" icon="logout" onClick={logout}>Sign out</Button>
        </ProfileRow>
      </Card>
      <Notice>Profile details are stored only in your browser for this frontend demo. Connect your backend before using real customer data.</Notice>
      {dialog && <Dialog title={dialog === 'password' ? 'Change password' : 'Remove local profile data?'} onClose={() => setDialog(null)} footer={dialog === 'password' ? <Button onClick={() => setDialog(null)}>Close</Button> : <>
        <Button variant="secondary" onClick={() => setDialog(null)}>Cancel</Button>
        <Button variant="danger" onClick={() => { setProfile({ ...DEFAULT_PROFILE }); setDraft({ ...DEFAULT_PROFILE }); setDialog(null); notify('Local profile information removed.'); }}>Remove profile data</Button>
      </>}>
        {dialog === 'password' ? <p>Connect the password-change action to your authentication backend. No password is stored or changed by this demo.</p> : <p>This removes your demo profile details from the browser. Your settings and saved analyses will remain.</p>}
      </Dialog>}
    </div>;
}
function ProfileRow({ title, description, children }) {
    return <div className="le-setting-row">
      <div>
        <strong>
          {title}
        </strong>
        <p>
          {description}
        </p>
      </div>
      <div>
        {children}
      </div>
    </div>;
}

