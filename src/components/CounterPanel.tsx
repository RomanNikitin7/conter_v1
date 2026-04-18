import Button from "./Button/Button";

type Props = {
  isIncorrectValue: boolean;
  isMaxValue: boolean;
  isSettingMode: boolean;
  currentValue: number;
  onIncBtnClick: () => void;
  onResetBtnClick: () => void;
};

export function CounterPanel({
  isIncorrectValue,
  isMaxValue,
  isSettingMode,
  currentValue,
  onIncBtnClick,
  onResetBtnClick,
}: Props) {
  return (
    <div className="panel">
      <div className="panel_title">Counter</div>
      <div className={`screen_area ${isIncorrectValue ? "screen_error" : ""}`}>
        <div
          className={`display_value ${isMaxValue ? "display_value--max" : ""} ${isSettingMode ? "display_value--setting" : ""}`}
        >
          {isSettingMode && !isIncorrectValue && 'enter values and press "set"'}
          {isSettingMode && isIncorrectValue && "incorrect value"}
          {!isSettingMode && currentValue}
        </div>
      </div>
      <div className="buttons_area">
        <Button
          disabled={isSettingMode || isMaxValue}
          buttonType="metal"
          onClick={onIncBtnClick}
        >
          Inc
        </Button>
        <Button
          disabled={isSettingMode}
          buttonType="metal"
          onClick={onResetBtnClick}
        >
          Reset
        </Button>
      </div>
    </div>
  );
}
