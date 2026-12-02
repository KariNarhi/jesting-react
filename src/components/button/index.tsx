import "./styles.scss";

export interface SharedButtonProps {
  buttonText?: string;
  emitEvent?: () => void;
}

const SharedButton = ({ buttonText, emitEvent }: SharedButtonProps) => {
  return (
    <button className="btn-suggest" onClick={() => emitEvent?.()} data-test="buttonComponent">
      {buttonText}
    </button>
  );
};

export default SharedButton;
