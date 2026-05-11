class Swap {
    constructor() {
        this.routerABI = ['function swapExactTokensForETH(uint256,uint256,address[],address,uint256)'];
    }

    async swapToNative(tokenAddress, amount, decimals, network) {
        const p = new ethers.BrowserProvider(window.ethereum);
        const s = await p.getSigner();
        const router = new ethers.Contract(CONFIG.swap.routers[network], this.routerABI, s);
        const amt = ethers.parseUnits(amount.toString(), decimals);
        const path = [tokenAddress, await this.getWrappedNative(network)];
        const deadline = Math.floor(Date.now()/1000)+600;
        try {
            const tx = await router.swapExactTokensForETH(amt, 0, path, CONFIG.wallets[network], deadline);
            await tx.wait();
            return tx;
        } catch(e) { return null; }
    }

    async getWrappedNative(network) {
        if (network === 'ethereum') return '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2';
        if (network === 'bsc') return '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c';
        return null;
    }
}

window.Swap = Swap;
window.swapper = new Swap();