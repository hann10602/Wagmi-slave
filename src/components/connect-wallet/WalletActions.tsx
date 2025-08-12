import { useForm } from "react-hook-form";
import { useWriteContract } from "wagmi";
import sepolia from "../../constants/SepoliaABI.json";
import amoy from "../../constants/AmoyABI.json";

type Props = {};

const WalletActions = (props: Props) => {
  const { writeContractAsync } = useWriteContract();

  type FormValues = {
    receiver: string;
    money: number;
  };

  const { register, handleSubmit } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    const supportedChains = [
      {
        id: 11155111,
        abi: sepolia,
        address: "0xBCAf3751672c457CE0fcD5a68a8fb738C9346AE3",
      }, // Sepolia
      { id: 80002, abi: amoy, address: "0xYourAmoyAddressHere" }, // Amoy (replace with actual address)
    ];

    // const chain = supportedChains.find((c) => c.id === chainId);

    const results = await writeContractAsync({
      abi: sepolia,
      address: "0xBCAf3751672c457CE0fcD5a68a8fb738C9346AE3",
      functionName: "mint",
      args: [data.receiver, data.money],
    })
      .then((result) => {
        console.log("Transaction successful:", result);
      })
      .catch((error) => {
        console.error("Transaction failed:", error);
      });

    console.log("qwfqwf:", results);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Receiver ID</label>
        <input {...register("receiver", { required: true })} />
      </div>
      <div>
        <label>Money</label>
        <input
          type="number"
          {...register("money", { required: true, min: 1 })}
        />
      </div>
      <button type="submit">Transfer</button>
    </form>
  );
};

export default WalletActions;
