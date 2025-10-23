# 🗳️ Encrypted Voting DAO

> **Private, Secure Voting Powered by Arcium's Encrypted Computation**
> 
> *A Solana-based voting platform where your choices remain completely confidential*

![Encrypted Voting Demo](https://img.shields.io/badge/Solana-Enabled-blue?logo=solana)
![Arcium Integration](https://img.shields.io/badge/Arcium-Encrypted%20Compute-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🎯 Overview

Encrypted Voting DAO demonstrates how **privacy-first voting** can be achieved on public blockchains using **Arcium's encrypted computation**. This dApp enables organizations and DAOs to conduct secure elections where individual votes remain confidential while ensuring the integrity and verifiability of results.

**Built for the Arcium Cypherpunk Hackathon** - showcasing innovative applications of encrypted compute on Solana.

## 🔐 Key Features

- **🛡️ Encrypted Voting** - Votes are encrypted using Arcium's Multi-Party Computation (MPC)
- **🔒 Private Tallying** - Results computed without revealing individual choices
- **🌐 Zero-Knowledge Proofs** - Verify vote integrity without exposing data
- **💻 Solana Integration** - Fast, scalable blockchain infrastructure
- **👛 Wallet Connect** - Seamless Phantom wallet integration
- **🎯 User-Friendly** - Intuitive interface for creating proposals and voting

## 🏗️ How It Works

### Architecture Overview



### Technical Flow
1. **Proposal Creation** - Admin creates voting proposals on-chain
2. **Encrypted Voting** - User votes are encrypted using Arcium's MPC
3. **Private Tally** - Votes are counted in encrypted form using Arcium compute
4. **Result Verification** - Final results are published with zero-knowledge proofs

### Arcium Integration
```typescript
// Vote Encryption
const encryptedVote = await arcium.encrypt(voteData, {
  privacy: 'zero-knowledge',
  circuit: 'vote_verification'
});

// Private Tally
const results = await arcium.compute('tally_votes', encryptedVotes, {
  privacy: 'zero-knowledge',
  verification: true
});


🚀 Quick Start
Prerequisites

-Node.js 18+
-Phantom Wallet browser extension
-Basic understanding of Solana dApps


Installation

1.Clone the repository
    git clone https://github.com/Adlaryy/encrypted-voting-dao.git
    cd encrypted-voting-dao

2.Install dependencies
    npm install

3.Run development server
    npm run dev

4.Open your browser
    http://localhost:3000



#Demo Usage
1. Connect Wallet - Click "Select Wallet" and connect Phantom
2. Create Proposal - Enter a voting topic and click "Create"
3. Cast Encrypted Vote - Vote "Yes" or "No" (votes are encrypted)
4. Tally Privately - Click "Tally with Arcium" for private computation
5. View Results - See final results without exposing individual votes

🛠️ Technology Stack
Layer:	    Technology
Blockchain:	Solana
Frontend:	Next.js 14, TypeScript, Tailwind CSS
Wallet:	    Phantom, Solana Wallet Adapter
Encryption:	Arcium SDK (Encrypted Compute)
Deployment:	Vercel



📁 Project Structure
encrypted-voting-dao/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx       # Root layout with wallet providers
│   │   ├── page.tsx         # Main voting interface
│   │   └── providers.tsx    # Solana wallet providers
│   └── lib/
│       └── mock-arcium.ts   # Arcium encrypted compute simulation
├── public/                  # Static assets
└── README.md               # This file


🔧Arcium Integration Details
    Encrypted Compute Benefits
    Confidentiality - Individual votes remain private
    Integrity - Results are verifiable without exposing data
    Flexibility - Supports various voting mechanisms
    Scalability - Solana's high throughput for mass voting


Use Cases Enabled
    DAO Governance - Private voting on proposals
    Corporate Decisions - Confidential board voting
    Community Polls - Sensitive opinion gathering
    Research Surveys - Anonymous data collection


🎥 Demo Video
    https://youtu.be/0fdBJyHGk6A

🚀 Live Demo
    https://encrypted-voting-dao.vercel.app/


🔮 Future Enhancements
-Real Arcium SDK integration (currently simulated)
-Quadratic voting implementation
-Multi-signature proposal creation
-Vote delegation features
-Advanced result analytics
-Mobile optimization


👥 Team
Built by my own alone with ❤️ for the Solana and Arcium ecosystems.

📄 License
MIT License - see LICENSE file for details.

<div align="center">
⭐ Star this repo if you find it useful!

Part of the Arcium Cypherpunk Hackathon submission

</div> ```
