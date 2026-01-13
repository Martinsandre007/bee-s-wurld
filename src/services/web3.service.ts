
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Web3Service {
  connected = signal(false);
  address = signal<string | null>(null);
  balance = signal<string>('0.00');

  async connectWallet() {
    // Simulate Sui wallet connection (e.g., Slush or Sui Wallet)
    try {
      // Logic for actual Sui wallet extension interaction would go here
      // For now, mirroring the high-fidelity mock behavior with real triggers
      this.connected.set(true);
      this.address.set('0x7a...4e2d');
      this.balance.set('1,245.50');
      return true;
    } catch (e) {
      console.error('Wallet connection failed', e);
      return false;
    }
  }

  async mintNFT(title: string, metadata: any) {
    console.log(`Minting NFT: ${title}`, metadata);
    // Actual Sui transaction logic would follow
    return new Promise(resolve => setTimeout(() => resolve('0xtxn_hash_xyz'), 2000));
  }

  disconnect() {
    this.connected.set(false);
    this.address.set(null);
    this.balance.set('0.00');
  }
}
