import { useBlockNumber } from "wagmi";

type Props = {};

const BlockNumber = (props: Props) => {
  const { data: blockNumber, isLoading } = useBlockNumber();

  return (
    <div>
      {isLoading ? "Loading..." : `Current Block Number: ${blockNumber}`}
    </div>
  );
};

export default BlockNumber;
