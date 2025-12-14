const CONTRACT_ADDRESS = '0xc042376EdCBEEb1009945446522CC7bfddAa8879'; // Адрес задеплоенного контракта на Sepolia
const CONTRACT_ABI = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "bidder",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "BidRefunded",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "bidder",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "timestamp",
                "type": "uint256"
            }
        ],
        "name": "BidPlaced",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "recipient",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "FundsWithdrawn",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "seller",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "string",
                "name": "title",
                "type": "string"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "startingPrice",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "endTime",
                "type": "uint256"
            }
        ],
        "name": "LotCreated",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            }
        ],
        "name": "LotCancelled",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "winner",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "finalPrice",
                "type": "uint256"
            }
        ],
        "name": "LotEnded",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "user",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "Withdrawal",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "MIN_AUCTION_DURATION",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "MIN_BID_INCREASE",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "MAX_AUCTION_DURATION",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "PLATFORM_FEE_PERCENT",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            }
        ],
        "name": "cancelLot",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "title",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "description",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "startingPrice",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "duration",
                "type": "uint256"
            }
        ],
        "name": "createLot",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            }
        ],
        "name": "endAuction",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getActiveLots",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getEndedLots",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            }
        ],
        "name": "getLot",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "lotId",
                        "type": "uint256"
                    },
                    {
                        "internalType": "address",
                        "name": "seller",
                        "type": "address"
                    },
                    {
                        "internalType": "string",
                        "name": "title",
                        "type": "string"
                    },
                    {
                        "internalType": "string",
                        "name": "description",
                        "type": "string"
                    },
                    {
                        "internalType": "uint256",
                        "name": "startingPrice",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "currentPrice",
                        "type": "uint256"
                    },
                    {
                        "internalType": "address",
                        "name": "currentBidder",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "endTime",
                        "type": "uint256"
                    },
                    {
                        "internalType": "bool",
                        "name": "isActive",
                        "type": "bool"
                    },
                    {
                        "internalType": "bool",
                        "name": "isEnded",
                        "type": "bool"
                    },
                    {
                        "internalType": "uint256",
                        "name": "bidCount",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct Auction.Lot",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            }
        ],
        "name": "getLotBids",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "address",
                        "name": "bidder",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "amount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "timestamp",
                        "type": "uint256"
                    },
                    {
                        "internalType": "bool",
                        "name": "isRefunded",
                        "type": "bool"
                    }
                ],
                "internalType": "struct Auction.Bid[]",
                "name": "",
                "type": "tuple[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "user",
                "type": "address"
            }
        ],
        "name": "getPendingWithdrawal",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "user",
                "type": "address"
            }
        ],
        "name": "getUserBids",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "user",
                "type": "address"
            }
        ],
        "name": "getUserLots",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "lotBids",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "address",
                        "name": "bidder",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "amount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "timestamp",
                        "type": "uint256"
                    },
                    {
                        "internalType": "bool",
                        "name": "isRefunded",
                        "type": "bool"
                    }
                ],
                "internalType": "struct Auction.Bid",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "lots",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "seller",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "title",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "description",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "startingPrice",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "currentPrice",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "currentBidder",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "endTime",
                "type": "uint256"
            },
            {
                "internalType": "bool",
                "name": "isActive",
                "type": "bool"
            },
            {
                "internalType": "bool",
                "name": "isEnded",
                "type": "bool"
            },
            {
                "internalType": "uint256",
                "name": "bidCount",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "pendingWithdrawals",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "lotId",
                "type": "uint256"
            }
        ],
        "name": "placeBid",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalLots",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalRevenue",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "userBids",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "userLots",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "withdraw",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "withdrawPlatformFees",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "stateMutability": "payable",
        "type": "receive"
    }
];

let contract;
let userAddress;
let currentFilter = 'active';

function init() {
    console.log('=== Инициализация приложения ===');
    console.log('CONTRACT_ADDRESS:', CONTRACT_ADDRESS);
    console.log('Протокол:', location.protocol);
    console.log('URL:', location.href);

    console.log('Установка обработчиков событий...');

    document.getElementById('connectWallet').addEventListener('click', connectWallet);
    console.log('Обработчик для connectWallet установлен');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', switchSection);
    });
    console.log('Обработчики для nav-btn установлены');

    document.getElementById('createLotForm').addEventListener('submit', createLot);
    console.log('Обработчик для createLotForm установлен');

    document.getElementById('withdrawBtn').addEventListener('click', withdraw);
    console.log('Обработчик для withdrawBtn установлен');

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', switchFilter);
    });
    console.log('Обработчики для filter-btn установлены');

    document.querySelector('.close').addEventListener('click', closeModal);
    console.log('Обработчик для close установлен');

    console.log('Все обработчики событий установлены');

    if (typeof ethers !== 'undefined') {
        console.log(' ethers.js загружен');
    } else {
        console.error(' ethers.js не загружен');
    }

    if (window.ethereum) {
        console.log('Проверка window.ethereum: ' + typeof window.ethereum);
        console.log('Проверка window.web3: ' + typeof window.web3);
        console.log(' window.ethereum найден');
    } else {
        console.warn(' MetaMask не обнаружен');
    }

    if (window.ethereum && window.ethereum.isMetaMask) {
        console.log(' MetaMask обнаружен');
        console.log('Ethereum provider: ' + window.ethereum);
        console.log('Is MetaMask: ' + window.ethereum.isMetaMask);
    }

    const provider = new ethers.providers.Web3Provider(window.ethereum);
    contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);

    provider.getNetwork().then(network => {
        console.log('Текущая сеть: ' + network.name + ' ChainId: ' + network.chainId);
        if (network.chainId !== 11155111) {
            console.warn(' Неправильная сеть! Ожидается Sepolia (11155111), текущая: ' + network.chainId);
        }
    });

    loadLots();
    console.log('=== Инициализация завершена ===');
}

async function connectWallet() {
    if (window.ethereum) {
        try {
            showLoading(true);
            console.log('Попытка подключения кошелька...');
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            userAddress = accounts[0];
            console.log('Кошелек подключен: ' + userAddress);

            // Получаем текущий chainId
            const chainId = await window.ethereum.request({ method: 'eth_chainId' });
            console.log('Chain ID: ' + chainId);
            const sepoliaChainId = '0xaa36a7';

            if (chainId !== sepoliaChainId) {
                console.log('Неправильная сеть. Текущая: ' + chainId + ' Ожидается: ' + sepoliaChainId);
                showNotification('Переключаемся на Sepolia...', false);
                try {
                    await window.ethereum.request({
                        method: 'wallet_switchEthereumChain',
                        params: [{ chainId: sepoliaChainId }],
                    });
                    console.log(' Сеть переключена на Sepolia');
                    showNotification('Сеть переключена! Перезагрузите страницу.', false);
                } catch (switchError) {
                    console.error(' Ошибка переключения:', switchError);
                    if (switchError.code === 4902) {
                        try {
                            await window.ethereum.request({
                                method: 'wallet_addEthereumChain',
                                params: [{
                                    chainId: sepoliaChainId,
                                    chainName: 'Sepolia Testnet',
                                    rpcUrls: ['https://rpc.sepolia.org'],
                                    nativeCurrency: { name: 'Sepolia ETH', symbol: 'ETH', decimals: 18 },
                                    blockExplorerUrls: ['https://sepolia.etherscan.io']
                                }],
                            });
                            console.log(' Sepolia добавлена, теперь переключаемся');

                            await window.ethereum.request({
                                method: 'wallet_switchEthereumChain',
                                params: [{ chainId: sepoliaChainId }],
                            });
                        } catch (addError) {
                            console.error(' Ошибка добавления сети:', addError);
                            showNotification('Ошибка добавления Sepolia: ' + addError.message, true);
                            return;
                        }
                    } else {
                        showNotification('Ошибка переключения сети: ' + switchError.message, true);
                        return;
                    }
                }
                location.reload();
            } else {
                console.log(' Уже на Sepolia');
            }

            const provider = new ethers.providers.Web3Provider(window.ethereum);
            contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider.getSigner());
            console.log('Контракт подключен с signer');

            document.getElementById('walletAddress').textContent = `${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;
            document.getElementById('connectWallet').style.display = 'none';

            loadUserData();
            loadLots();
        } catch (error) {
            console.error(' Ошибка подключения:', error);
            showNotification('Ошибка: ' + error.message, true);
        } finally {
            showLoading(false);
        }
    } else {
        showNotification('MetaMask не установлен!', true);
    }
}

function switchSection(e) {
    const section = e.target.dataset.section;
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(`${section}-section`).classList.add('active');

    if (section === 'my-lots') loadMyLots();
    if (section === 'my-bids') loadMyBids();
    if (section === 'withdraw') loadPendingWithdrawal();
}

function switchFilter(e) {
    currentFilter = e.target.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    loadLots();
}

async function createLot(e) {
    e.preventDefault();
    if (!contract || !userAddress) return;

    const title = document.getElementById('lotTitle').value;
    const description = document.getElementById('lotDescription').value;
    const startingPrice = ethers.utils.parseEther(document.getElementById('startingPrice').value);
    const duration = parseInt(document.getElementById('duration').value) * 86400; // дни в секунды

    try {
        showLoading(true);
        const tx = await contract.createLot(title, description, startingPrice, duration);
        await tx.wait();
        showNotification('Лот создан!');
        e.target.reset();
        loadLots();
    } catch (error) {
        showNotification('Ошибка создания лота: ' + error.message, true);
    } finally {
        showLoading(false);
    }
}

async function loadLots() {
    if (!contract) return;

    console.log('Загрузка лотов...');

    try {
        const lotsList = document.getElementById('lotsList');
        lotsList.innerHTML = '<div class="empty-state"><p>Загрузка...</p></div>';

        let lotIds;
        if (currentFilter === 'active') {
            lotIds = await contract.getActiveLots();
        } else {
            lotIds = await contract.getEndedLots();
        }

        if (lotIds.length === 0) {
            lotsList.innerHTML = '<div class="empty-state"><p>Нет лотов</p></div>';
            return;
        }

        lotsList.innerHTML = '';

        for (const lotId of lotIds) {
            const lot = await contract.getLot(lotId);
            const card = createLotCard(lot);
            lotsList.appendChild(card);
        }
    } catch (error) {
        console.error(' Ошибка загрузки лотов:', error);
        showNotification('Ошибка загрузки лотов: ' + error.message, true);
    }
}

function createLotCard(lot) {
    const card = document.createElement('div');
    card.className = 'lot-card';
    card.dataset.lotId = lot.lotId.toString();

    const timeLeft = lot.isEnded ? 'Завершён' : new Date(lot.endTime * 1000).toLocaleString();

    card.innerHTML = `
        <h3>${lot.title}</h3>
        <p>Описание: ${lot.description}</p>
        <p class="lot-price">Текущая цена: ${ethers.utils.formatEther(lot.currentPrice)} ETH</p>
        <p>Продавец: ${lot.seller.slice(0, 6)}...${lot.seller.slice(-4)}</p>
        <p>Окончание: ${timeLeft}</p>
        <p>Ставок: ${lot.bidCount}</p>
    `;

    card.addEventListener('click', () => openLotModal(lot.lotId));

    return card;
}

async function openLotModal(lotId) {
    try {
        showLoading(true);
        const lot = await contract.getLot(lotId);
        const bids = await contract.getLotBids(lotId);

        document.getElementById('modalTitle').textContent = lot.title;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
            <p>Описание: ${lot.description}</p>
            <p>Продавец: ${lot.seller}</p>
            <p>Начальная цена: ${ethers.utils.formatEther(lot.startingPrice)} ETH</p>
            <p>Текущая цена: ${ethers.utils.formatEther(lot.currentPrice)} ETH</p>
            <p>Текущий bidder: ${lot.currentBidder || 'Нет'}</p>
            <p>Окончание: ${new Date(lot.endTime * 1000).toLocaleString()}</p>
            <p>Статус: ${lot.isActive ? 'Активен' : 'Завершён'}</p>
        `;

        const bidHistory = document.createElement('div');
        bidHistory.className = 'bid-history';
        bidHistory.innerHTML = '<h3>История ставок</h3>';
        bids.forEach(bid => {
            bidHistory.innerHTML += `
                <div class="bid-item">
                    <span>${bid.bidder.slice(0, 6)}...${bid.bidder.slice(-4)}</span>
                    <span>${ethers.utils.formatEther(bid.amount)} ETH</span>
                    <span>${new Date(bid.timestamp * 1000).toLocaleString()}</span>
                </div>
            `;
        });
        content.appendChild(bidHistory);

        const bidSection = document.getElementById('bidSection');
        bidSection.style.display = lot.isActive ? 'block' : 'none';

        document.getElementById('placeBidBtn').onclick = () => placeBid(lotId);
        document.getElementById('endAuctionBtn').style.display = lot.seller === userAddress && lot.isActive ? 'inline-block' : 'none';
        document.getElementById('endAuctionBtn').onclick = () => endAuction(lotId);
        document.getElementById('cancelLotBtn').style.display = lot.seller === userAddress && lot.isActive && lot.bidCount === 0 ? 'inline-block' : 'none';
        document.getElementById('cancelLotBtn').onclick = () => cancelLot(lotId);

        document.getElementById('lotModal').style.display = 'block';
    } catch (error) {
        showNotification('Ошибка открытия лота: ' + error.message, true);
    } finally {
        showLoading(false);
    }
}

function closeModal() {
    document.getElementById('lotModal').style.display = 'none';
}

async function placeBid(lotId) {
    if (!contract) return;

    const bidAmount = ethers.utils.parseEther(document.getElementById('bidAmount').value);

    try {
        showLoading(true);
        const tx = await contract.placeBid(lotId, { value: bidAmount });
        await tx.wait();
        showNotification('Ставка размещена!');
        closeModal();
        loadLots();
    } catch (error) {
        showNotification('Ошибка размещения ставки: ' + error.message, true);
    } finally {
        showLoading(false);
    }
}

async function endAuction(lotId) {
    if (!contract) return;

    try {
        showLoading(true);
        const tx = await contract.endAuction(lotId);
        await tx.wait();
        showNotification('Аукцион завершен!');
        closeModal();
        loadLots();
    } catch (error) {
        showNotification('Ошибка завершения аукциона: ' + error.message, true);
    } finally {
        showLoading(false);
    }
}

async function cancelLot(lotId) {
    if (!contract) return;

    if (!confirm('Вы уверены, что хотите отменить этот лот?')) return;

    try {
        showLoading(true);
        const tx = await contract.cancelLot(lotId);
        await tx.wait();
        showNotification('Лот отменен!');
        closeModal();
        loadLots();
    } catch (error) {
        showNotification('Ошибка отмены лота: ' + error.message, true);
    } finally {
        showLoading(false);
    }
}

async function loadMyLots() {
    if (!contract || !userAddress) return;

    try {
        const myLotsList = document.getElementById('myLotsList');
        myLotsList.innerHTML = '<div class="empty-state"><p>Загрузка...</p></div>';

        const lotIds = await contract.getUserLots(userAddress);

        if (lotIds.length === 0) {
            myLotsList.innerHTML = '<div class="empty-state"><p>У вас нет созданных лотов</p></div>';
            return;
        }

        myLotsList.innerHTML = '';

        for (const lotId of lotIds) {
            const lot = await contract.getLot(lotId);
            const card = createLotCard(lot);
            myLotsList.appendChild(card);
        }
    } catch (error) {
        showNotification('Ошибка загрузки ваших лотов: ' + error.message, true);
    }
}

async function loadMyBids() {
    if (!contract || !userAddress) return;

    try {
        const myBidsList = document.getElementById('myBidsList');
        myBidsList.innerHTML = '<div class="empty-state"><p>Загрузка...</p></div>';

        const lotIds = await contract.getUserBids(userAddress);

        if (lotIds.length === 0) {
            myBidsList.innerHTML = '<div class="empty-state"><p>У вас нет ставок</p></div>';
            return;
        }

        const uniqueLotIds = [...new Set(lotIds.map(id => id.toString()))];
        myBidsList.innerHTML = '';

        for (const lotId of uniqueLotIds) {
            const lot = await contract.getLot(lotId);
            const card = createLotCard(lot);
            myBidsList.appendChild(card);
        }
    } catch (error) {
        showNotification('Ошибка загрузки ваших ставок: ' + error.message, true);
    }
}

async function loadPendingWithdrawal() {
    if (!contract || !userAddress) return;

    try {
        console.log('=== Вызов getPendingWithdrawal для:', userAddress);
        const amount = await contract.getPendingWithdrawal(userAddress);
        console.log(' Сумма:', ethers.utils.formatEther(amount));
        document.getElementById('pendingAmount').textContent = ethers.utils.formatEther(amount);
    } catch (error) {
        console.error(' Ошибка:', error);
        showNotification('Ошибка загрузки суммы вывода: ' + error.message, true);
    }
}

async function withdraw() {
    if (!contract) return;

    try {
        showLoading(true);
        const tx = await contract.withdraw();
        await tx.wait();
        showNotification('Средства успешно выведены!');
        loadPendingWithdrawal();
    } catch (error) {
        showNotification('Ошибка вывода средств: ' + error.message, true);
    } finally {
        showLoading(false);
    }
}

async function loadUserData() {
    loadPendingWithdrawal();
}

function showLoading(show) {
    document.getElementById('loading').style.display = show ? 'flex' : 'none';
}

function showNotification(message, isError = false) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${isError ? 'error' : ''} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

init();