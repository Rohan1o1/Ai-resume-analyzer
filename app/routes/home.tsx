import { resumes } from "constants/index";
import Navbar from "~/components/Navbar";
import ResumeCard from "~/components/ResumeCard";
import type { Route } from "./+types/home";
import { usePuterStore } from '../lib/puter';
import { useLocation } from 'react-router';
import { useNavigate } from "react-router";
import { useEffect } from "react";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "smart feedback for ypur welcome page" },
  ];
}

export default function Home() {
  const{auth} = usePuterStore();

  const navigate= useNavigate();
  useEffect(() => {
    if(!auth.isAuthenticated)navigate('/auth?next=/');
   
  }, [auth.isAuthenticated])
  
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar/>
  <section className='main-section'>
    <div className="page-heading">
      <h1>Track your application & resume Rating </h1>
      <h2>
        Reviwe your submission and check AI-powered
      </h2>
    </div>
  
  {resumes.length>0 &&(
    <div className="resumes-section">{
    resumes.map((resume)=>(
      <ResumeCard key={resume.id} resume ={resume}/>
    ))}
    </div>
  )}
  </section>
  </main>
}
