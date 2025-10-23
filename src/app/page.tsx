'use client';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useState, useEffect } from 'react';
import { mockArcium } from '@/lib/mock-arcium';

export default function Home() {
  const { connected, publicKey } = useWallet();
  const [proposals, setProposals] = useState<any[]>([]);
  const [encryptedVotes, setEncryptedVotes] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [currentResults, setCurrentResults] = useState({ yes: 0, no: 0, abstain: 0 });
  const [newProposalTitle, setNewProposalTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [votingInProgress, setVotingInProgress] = useState<number | null>(null);

  // Create new proposal
  const createProposal = (title: string) => {
    if (!title.trim()) return;
    
    const newProposal = {
      id: Date.now(),
      title: title.trim(),
      createdAt: new Date().toLocaleDateString('en-US')
    };
    setProposals([...proposals, newProposal]);
    setNewProposalTitle('');
  };

  // Cast encrypted vote
  const castVote = async (proposalId: number, vote: 'yes' | 'no') => {
    if (!connected) {
      alert('Please connect your wallet first!');
      return;
    }

    setVotingInProgress(proposalId);
    setIsLoading(true);

    try {
      if (!(window as any).arciumInitialized) {
        await mockArcium.initialize();
        (window as any).arciumInitialized = true;
      }

      const voteData = {
        proposalId,
        vote,
        voter: publicKey?.toString().slice(0, 8) + '...',
        proposalTitle: proposals.find(p => p.id === proposalId)?.title,
        timestamp: new Date().toISOString()
      };

      const encryptedVote = await mockArcium.encrypt(voteData, {
        privacy: 'zero-knowledge',
        circuit: 'vote_verification'
      });

      setEncryptedVotes(prev => [...prev, encryptedVote]);
      
      alert(`✅ Vote successfully encrypted with Arcium!\n\n🔐 Privacy: Zero-Knowledge Proof\n📊 Circuit: Vote Verification`);
    } catch (error) {
      console.error('Voting error:', error);
      alert('Error casting vote. Please try again.');
    } finally {
      setVotingInProgress(null);
      setIsLoading(false);
    }
  };

  // Tally votes privately
  const tallyVotes = async () => {
    if (encryptedVotes.length === 0) {
      alert('No votes to tally yet!');
      return;
    }

    setIsLoading(true);
    
    try {
      const result = await mockArcium.compute('tally_votes', encryptedVotes, {
        privacy: 'zero-knowledge',
        verification: true
      });

      setCurrentResults(result.results);
      setShowResults(true);
      
      alert(`🔒 Arcium Private Computation Complete!\n\n✅ Yes: ${result.results.yes} votes\n❌ No: ${result.results.no} votes\n📊 Total: ${result.totalVotes} votes`);
    } catch (error) {
      console.error('Tally error:', error);
      alert('Error tallying votes. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Reset demo
  const resetDemo = () => {
    setProposals([]);
    setEncryptedVotes([]);
    setShowResults(false);
    setCurrentResults({ yes: 0, no: 0, abstain: 0 });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🗳️ Encrypted Voting DAO
          </h1>
          <p className="text-gray-600 mb-4">
            Private, secure voting powered by Arcium encrypted computation
          </p>
          
          <div className="flex justify-between items-center bg-white rounded-lg shadow-sm p-4">
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-700">
                Status: <span className={connected ? "text-green-600" : "text-red-600"}>
                  {connected ? 'Connected ✅' : 'Disconnected ❌'}
                </span>
              </p>
              {publicKey && (
                <p className="text-xs text-gray-600">
                  Wallet: {publicKey.toString().slice(0, 8)}...{publicKey.toString().slice(-8)}
                </p>
              )}
            </div>
            <WalletMultiButton />
          </div>
        </div>

        {!connected ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-2xl">🔐</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Connect Your Wallet to Start Voting
            </h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              This demo showcases encrypted voting using Arcium technology. 
              Your votes are encrypted and tallied privately - no one can see how you voted!
            </p>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-sm text-yellow-800">
                💡 <strong>Demo Tip:</strong> Install Phantom Wallet from Chrome Web Store if you don't have it yet.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg shadow-sm p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{proposals.length}</div>
                <div className="text-sm text-gray-600">Active Proposals</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{encryptedVotes.length}</div>
                <div className="text-sm text-gray-600">Encrypted Votes</div>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {showResults ? currentResults.yes + currentResults.no + currentResults.abstain : '?'}
                </div>
                <div className="text-sm text-gray-600">Total Tallied</div>
              </div>
            </div>

            {/* Create Proposal Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Create New Proposal</h2>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newProposalTitle}
                  onChange={(e) => setNewProposalTitle(e.target.value)}
                  placeholder="What should we vote on? e.g., 'Add new feature X'"
                  className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black placeholder-gray-500"
                  onKeyPress={(e) => e.key === 'Enter' && createProposal(newProposalTitle)}
                />
                <button
                  onClick={() => createProposal(newProposalTitle)}
                  disabled={!newProposalTitle.trim()}
                  className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold"
                >
                  Create
                </button>
              </div>
            </div>

            {/* Active Proposals Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Active Proposals</h2>
                <span className="text-sm text-gray-500">{proposals.length} proposals</span>
              </div>
              
              {proposals.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">📋</div>
                  <p>No proposals yet. Create one above to get started!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {proposals.map((proposal) => (
                    <div key={proposal.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">{proposal.title}</h3>
                      <p className="text-sm text-gray-500 mb-3">Created: {proposal.createdAt}</p>
                      <div className="flex space-x-3">
                        <button
                          onClick={() => castVote(proposal.id, 'yes')}
                          disabled={isLoading && votingInProgress === proposal.id}
                          className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-400 font-semibold transition-colors"
                        >
                          {isLoading && votingInProgress === proposal.id ? '⏳ Encrypting...' : '👍 Vote Yes'}
                        </button>
                        <button
                          onClick={() => castVote(proposal.id, 'no')}
                          disabled={isLoading && votingInProgress === proposal.id}
                          className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 disabled:bg-gray-400 font-semibold transition-colors"
                        >
                          {isLoading && votingInProgress === proposal.id ? '⏳ Encrypting...' : '👎 Vote No'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Results Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Voting Results</h2>
                <div className="flex space-x-3">
                  <button
                    onClick={tallyVotes}
                    disabled={encryptedVotes.length === 0 || isLoading}
                    className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold"
                  >
                    {isLoading ? '⏳ Computing...' : '🔒 Tally with Arcium'}
                  </button>
                  <button
                    onClick={resetDemo}
                    className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 font-semibold"
                  >
                    🔄 Reset Demo
                  </button>
                </div>
              </div>
              
              {showResults ? (
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border border-purple-200">
                  <h3 className="font-semibold text-lg text-gray-800 mb-4 text-center">
                    🔐 Encrypted Tally Results
                  </h3>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">{currentResults.yes}</div>
                      <div className="text-sm text-gray-600">Yes Votes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-600">{currentResults.no}</div>
                      <div className="text-sm text-gray-600">No Votes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-600">{currentResults.abstain}</div>
                      <div className="text-sm text-gray-600">Abstain</div>
                    </div>
                  </div>
                  <div className="text-center text-sm text-gray-600 bg-white rounded p-3">
                    <strong>Arcium Technology:</strong> Votes are encrypted and tallied privately. 
                    Individual voting choices remain completely confidential.
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">📊</div>
                  <p>No results yet. Cast some votes and click "Tally with Arcium"!</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}