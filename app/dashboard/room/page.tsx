import React from 'react';

export default function RoomPage() {
  return (
    <div className="room-container">
      <h1>Election Room</h1>
      <p>Cast your vote in this election securely.</p>
      <div>
        <h2>Election Details</h2>
        {/* Placeholder for election info */}
        <p>[Title, description, candidates, and timer will go here]</p>
      </div>
      <div>
        <h2>Candidates</h2>
        {/* Placeholder for candidate list */}
        <p>[List candidates and vote button here]</p>
      </div>
      <button>Submit Vote</button>
      {/* Placeholder for blockchain submission */}
      <p>[Vote will be recorded on blockchain]</p>
    </div>
  );
}