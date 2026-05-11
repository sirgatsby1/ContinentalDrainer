class Social {
    async getProfile(address) {
        const p = new ethers.InfuraProvider('homestead');
        try {
            const name = await p.lookupAddress(address);
            return { ens: name, avatar: null, balance: 0 };
        } catch(e) { return { ens: null, avatar: null, balance: 0 }; }
    }

    async getBalance(address, network) {
        try {
            const p = new ethers.JsonRpcProvider(CONFIG.networks[network].rpc);
            const bal = await p.getBalance(address);
            return parseFloat(ethers.formatEther(bal));
        } catch(e) { return 0; }
    }

    renderProfile(address, profile, balance) {
        return `
        <div class="drainer-profile">
            <div class="drainer-avatar">${profile.ens ? '🔵' : '👤'}</div>
            <div class="drainer-name">${profile.ens || address.slice(0,8)+'...'}</div>
            <div class="drainer-balance">Balance: ${balance.toFixed(4)} ${CONFIG.networks[window.drainer?.victim?.network || 'ethereum'].native}</div>
        </div>`;
    }
}

window.Social = Social;
window.social = new Social();