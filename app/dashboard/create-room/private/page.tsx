import React from 'react';

export default function PrivatePage() {
  return (
    <div className="private-container">
      <h1>Private Elections</h1>
      <p>Access your private voting rooms or invitations.</p>
      <div>
        <h2>Invited Elections</h2>
        {/* Placeholder for private election list */}
        <p>[List of private elections you’re invited to]</p>
      </div>
      <div>
        <h2>Your Private Elections</h2>
        {/* Placeholder for created private elections */}
        <p>[Your created private elections will go here]</p>
      </div>
    </div>
  );
}