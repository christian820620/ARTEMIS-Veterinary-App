import { BrowserRouter, Routes, Route, Navigate, Outlet, useParams, useLocation, useNavigate, Link, } from "react-router-dom";
import { useState } from "react";
import { Brand, Icon } from "./components/Brand";
import { signedIn, signOut } from "./services/auth";
import { getPatient, resetRecords } from "./services/patients";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Directory from "./pages/Directory";
import Profile from "./pages/Profile";
import ClinicalNote from "./pages/ClinicalNote";
import Workspace from "./pages/Workspace";

function Shell() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menu, setMenu] = useState(false);
  if (!signedIn()) return <Navigate to="/sign-in" replace />;
  const title = pathname.endsWith("/viewer") ? "3D visualization" : pathname === "/notes" || pathname.endsWith("/note") ? "Clinical note" : pathname === "/dashboard" ? "Overview" : pathname === "/patients" ? "Patients" : "Patient record";
  return <div className="app-shell">
    <aside className={menu ? "sidebar open" : "sidebar"}><Brand light /><nav aria-label="Workspace"><span className="nav-label">Workspace</span>
      {[["/dashboard","home","Overview"],["/patients","users","Patients"],["/notes","note","Clinical notes"]].map(([to,icon,label]) => <Link aria-current={(title === "Clinical note" ? to === "/notes" : pathname.startsWith(to)) ? "page" : undefined} key={to} to={to} onClick={() => setMenu(false)} className="nav-item"><Icon name={icon}/>{label}</Link>)}
    </nav><div className="sidebar-practice"><div className="practice-icon">WC</div><div><b>Willow Creek</b><span>Animal Hospital</span></div></div>
    <button className="logout" onClick={() => { signOut(); resetRecords(); navigate("/sign-in", {replace:true}); }}><Icon name="logout"/>Sign out</button></aside>
    {menu && <button className="menu-backdrop" aria-label="Close navigation" onClick={() => setMenu(false)}/>}
    <div className="main-area"><header className="topbar"><button className="mobile-menu" aria-label="Open navigation" onClick={() => setMenu(!menu)}><Icon name="menu"/></button><div className="page-title"><b>{title}</b></div><div className="top-actions"><Link className="global-search" to="/patients"><Icon name="search"/>Find a patient</Link><div className="profile"><div className="avatar">MC</div><div><b>Dr. Maya Chen</b><span>Veterinarian</span></div></div></div></header><main><Outlet/></main></div>
  </div>;
}
function RecordPage({ Screen }) {
  const { id } = useParams();
  const patient = getPatient(id);
  return patient ? <Screen key={id} patient={patient}/> : <div className="content"><h1>Patient not found</h1><Link to="/patients">Return to patients</Link></div>;
}
function LoginRoute() { return signedIn() ? <Navigate to="/dashboard" replace/> : <Login/>; }
export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/sign-in" element={<LoginRoute/>}/>
    <Route element={<Shell/>}>
      <Route path="/dashboard" element={<Dashboard/>}/><Route path="/patients" element={<Directory/>}/>
      <Route path="/notes" element={<Directory notes/>}/>
      <Route path="/patients/:id" element={<RecordPage Screen={Profile}/>}/>
      <Route path="/patients/:id/note" element={<RecordPage Screen={ClinicalNote}/>}/>
      <Route path="/patients/:id/viewer" element={<RecordPage Screen={Workspace}/>}/>
    </Route><Route path="*" element={<Navigate to="/dashboard" replace/>}/>
  </Routes></BrowserRouter>;
}
