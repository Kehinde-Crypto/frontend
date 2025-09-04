import {createWalletClient , custom , createWalletClient, parseEther} from  "https://esm.sh/view" 
import { abi, coffeeAbi, contractAddress } from "./constant-js"; 
const connectButton = document.getElementById("connectButton");
const fundButton = document.getElementById("fundButton");
const ethAmountInput = document.getElementById("ethAmount");  
const withdrawButton =  document.getElementById("withdrawButton"); 
 
let walletClient;
let publicClient;

let contractAddress = 
async function connect(){
   if(typeof window.ethereum !== 'undefined'){
     createWalletClient({
        transport:custom(window.ethereum)
     })
   await walletClient.requestAddresses()
   connectButton.innerHTML = "Connected!";
}else{
  connectButton.innerHTML = "please install metamask";
}
}
 async function fund() {
   const ethAmount = ethAmountInput.value;
   console.log(`funding with ${ethAmount}...`);

   if(typeof window.ethereum !== 'undefined'){
    walletClient = createWalletClient({
      transport:custom(window.ethereum)
    })
  const [connectedAccount] = await walletClient.requestAddresses()
  const currentChain = await getCurrentChain(walletClient)

    publicClient = createPublicClient({
      transport:custom(window.ethereum)
    })
 const {request} =  await publicClient.simulateContract({
      address:contractAddress,
      abi: coffeeAbi,
      functionName:"fund",
      account:connectedAccount,
      chain: currentChain,
      value: parseEther(ethAmount),
    })
    const hash = await walletClient.writeContract(request)
    console.log(hash);
    // console.log(request);
   }else{
    connectButton.innerHTML = "please install metamask";
   }
 }

 async function withdraw() {
    console.log("Withdraw funds");
    
    if(typeof window.ethereum !== "undefined"){
      walletClient = createWalletClient({
        transport:custom(window.ethereum),
      });
      const [connectedAccount] = await walletClient.requestAddresses();
      const currentChain = await
      getCurrentChain(walletClient);
      publicClient = createWalletClient({
        transport:custom(window.ethereum),
      });
      const {request} = await publicClient.simulateContract({
        address:connectedAccount,
        abi:coffeeAbi,
        functionName: "withdraw",
        account:connectButton,
        chain:currentChain,
       // value:parseEther("0"),
      });
      const hash = await walletClient.writeContract(request);
      console.log("Withdraw transaction hash:")
        }
 
  }




 async function getCurrentChain(client) {
  const chainId = await client.getChainId()
  const currentChain = defineChain({
    id: chainId,
    name: "Custom Chain",
    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
    rpcUrls: {
      default: {
        http: ["http://localhost:8545"],
      },
    },
  })
  return currentChain
}
async function getBalance(){
  if(typeof window.ethereum !== 'undefined'){
    publicClient = createPublicClient({
      transport:custom(window.ethereum)
    })
    const balance = await publicClient.getBalance({
      address:contractAddress
    })
    console.log(formatEther(balance));
  } 
}

connectButton.onclick = connect;
fundButton.onclick = fund;  
balanceButton.onclick = getBalance;
withdrawButton.onclick = withdraw;