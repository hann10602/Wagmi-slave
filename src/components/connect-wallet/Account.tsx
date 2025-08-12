import {
  useAccount,
  useBalance,
  useDisconnect,
  useEnsAvatar,
  useEnsName,
  useReadContract,
} from "wagmi";
import WalletActions from "./WalletActions";
import sepolia from "../../constants/SepoliaABI.json";

type Props = {};

const Account = (props: Props) => {
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: ensName } = useEnsName({ address });
  const { data: ensAvatar } = useEnsAvatar({ name: ensName! });

  const { data: balance } = useReadContract({
    abi: sepolia,
    address: "0xBCAf3751672c457CE0fcD5a68a8fb738C9346AE3",
    functionName: "balanceOf",
    args: [address],
  });

  console.log("balance", balance);

  return (
    <div>
      {ensAvatar && <img alt="ENS Avatar" src={ensAvatar} />}
      <div>address: {address}</div>
      <div>
        balance: {balance ? (Number(balance) / 10 ** 6).toString() : "None"}
      </div>
      <button onClick={() => disconnect()}>Disconnect</button>
      <WalletActions />
    </div>
  );
};

export default Account;
