
export const meta =()=>([
  {title:'Resumind|Auth'},
  {name:'discription',content:'login to your account'}
]) 
import React from 'react'
import { usePuterStore } from '../lib/puter';
import {  useLocation } from 'react-router';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';

const auth = () => {
  const{isLoading, auth} = usePuterStore();
  const location = useLocation();
const next = location.search.split('next=')[1];
const navigate= useNavigate();
  useEffect(() => {
    if(auth.isAuthenticated)navigate(next);
   
  }, [auth.isAuthenticated,next])
  
  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen flex items-center justify-center">
      <div className="gradient-border shadow-lg">
        <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
          <div className="flex felx-col gap-8">
          <h1>Welcome</h1>
          <h2>Log in to continue your job journey</h2>
          </div>
          <div className="">
            {isLoading?
           ( <button className='auth-button animate-pulse'>
                <p>signing you in ...</p>
            </button>):(<>
            {auth.isAuthenticated?(<button className='auth-button' onClick={auth.signOut}>Log Out</button>):(<button className='auth-button' onClick={auth.signIn}>Log IN</button>)}</>)}
          </div>
        </section>
      </div>
    </main>
  )
}

export default auth