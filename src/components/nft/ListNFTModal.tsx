'use client';

import { useState } from 'react';
import { NFTItem } from '@/types/nft';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

interface ListNFTModalProps {
  nft: NFTItem;
  isOpen: boolean;
  onClose: () => void;
}

export default function ListNFTModal({ nft, isOpen, onClose }: ListNFTModalProps) {
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('7');

  const DURATION_OPTIONS = [
    { label: '1 day', value: '1' },
    { label: '3 days', value: '3' },
    { label: '7 days', value: '7' },
    { label: '30 days', value: '30' },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`List ${nft.name}`}>
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-bg-secondary border border-white/5">
          <div className="w-12 h-12 rounded-lg bg-accent-blue/10 flex items-center justify-center text-accent-blue font-bold">
            #{nft.tokenId}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{nft.name}</p>
            <p className="text-xs text-slate-400">{nft.collectionName}</p>
          </div>
        </div>

        <Input
          label="Listing Price (TAO)"
          type="number"
          placeholder="0.00"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          suffix={<span className="text-xs">TAO</span>}
        />

        {price && parseFloat(price) > 0 && (
          <div className="flex justify-between text-xs text-slate-400">
            <span>Platform fee (2.5%)</span>
            <span>{(parseFloat(price) * 0.025).toFixed(4)} TAO</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Duration</label>
          <div className="grid grid-cols-4 gap-2">
            {DURATION_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setDuration(opt.value)}
                className={`py-2 rounded-lg text-xs font-medium transition-all ${
                  duration === opt.value
                    ? 'bg-accent-blue text-white'
                    : 'bg-bg-secondary border border-white/8 text-slate-300 hover:border-white/20'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <Button
          fullWidth
          size="lg"
          disabled={!price || parseFloat(price) <= 0}
          onClick={() => {
            alert('NFT marketplace contracts not deployed yet — coming soon!');
            onClose();
          }}
        >
          List for Sale
        </Button>
      </div>
    </Modal>
  );
}
