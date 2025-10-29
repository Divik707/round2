import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="home-container">
      <h1>Welcome to Decentralized Voting</h1>
      <p>Power your voice with secure, transparent elections.</p>
      <div>
        <Link href="/dashboard">Go to Dashboard</Link>
        <Link href="/create-room">Create Election</Link>
        <Link href="/private">Private Elections</Link>
        <Link href="/public">Public Elections</Link>
      </div>
    </div>
  );
}