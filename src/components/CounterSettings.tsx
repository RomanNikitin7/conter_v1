import type { ChangeEvent } from "react";
import Button from "./Button/Button";
import SettingRow from "./SettingRow/SettingRow";

type Props = {
  isIncorrectMax: boolean;
  maxValue: number;
  startValue: number;
  onChangeMaxValue: (e: ChangeEvent<HTMLInputElement>) => void;
  isIncorrectStart: boolean;
  onChangeStartValue: (e: ChangeEvent<HTMLInputElement>) => void;
  onSetBtnClick: () => void;
  isSettingMode: boolean;
};

export function CounterSettings({
  isIncorrectMax,
  maxValue,
  onChangeMaxValue,
  isIncorrectStart,
  startValue,
  onChangeStartValue,
  isSettingMode,
  onSetBtnClick,
}: Props) {
  return (
    <div className="panel">
      <div className="panel_title">Settings</div>
      <div className="settings_content">
        <SettingRow
          title="Max Value:"
          isIncorrect={isIncorrectMax}
          inputValue={maxValue}
          onChange={onChangeMaxValue}
        />
        <SettingRow
          title="Start Value:"
          isIncorrect={isIncorrectStart}
          inputValue={startValue}
          onChange={onChangeStartValue}
        />
      </div>
      <div className="buttons_area">
        <Button
          disabled={!isSettingMode || isIncorrectMax || isIncorrectStart}
          buttonType="metal"
          onClick={onSetBtnClick}
        >
          Set
        </Button>
      </div>
    </div>
  );
}
