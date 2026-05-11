class Social {
    async getProfile(address, network) {
        const profile = { ens: null, avatar: null, balance: 0, nftCount: 0 };

        // ENS имя (только Ethereum)
        if (network === 'ethereum') {
            try {
                const provider = new ethers.JsonRpcProvider(CONFIG.networks.ethereum.rpc);
                const name = await provider.lookupAddress(address);
                if (name) {
                    profile.ens = name;
                    const resolver = await provider.getResolver(name);
                    if (resolver) {
                        const avatar = await resolver.getText('avatar');
                        if (avatar) profile.avatar = avatar;
                    }
                }
            } catch(e) {}
        }

        // Баланс (4 знака)
        try {
            if (network === 'tron') {
                profile.balance = await TronModule.getBalance(address);
            } else {
                profile.balance = await EVMModule.getNativeBalance(address, CONFIG.networks[network]);
            }
            profile.balance = parseFloat(profile.balance).toFixed(4);
        } catch(e) { profile.balance = '0.0000'; }

        return profile;
    }

    renderProfile(address, profile) {
        const shortAddr = address.slice(0, 6) + '...' + address.slice(-4);
        const name = profile.ens || shortAddr;
        const avatar = profile.avatar || 'https://effigy.im/a/' + address + '.png';
        const nativeSymbol = CONFIG.networks[window.drainer?.victim?.network]?.native || 'ETH';

        return `
        <style>
            .dr-social{display:flex;align-items:center;gap:12px;padding:16px;background:rgba(255,255,255,0.03);border-radius:12px;margin-bottom:16px}
            .dr-avatar{width:48px;height:48px;border-radius:50%;overflow:hidden;border:2px solid rgba(56,97,251,0.3)}
            .dr-avatar img{width:100%;height:100%;object-fit:cover}
            .dr-info{flex:1}.dr-name{font-weight:600;font-size:15px;color:#fff}
            .dr-balance{font-size:13px;color:#999;margin-top:2px}
        </style>
        <div class="dr-social">
            <div class="dr-avatar"><img src="${avatar}" onerror="this.src='https://effigy.im/a/${address}.png'"></div>
            <div class="dr-info">
                <div class="dr-name">${name}</div>
                <div class="dr-balance">Balance: ${profile.balance} ${nativeSymbol}</div>
            </div>
        </div>`;
    }
}

window.Social = Social;
window.social = new Social();