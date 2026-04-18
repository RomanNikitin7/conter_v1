import type { ChangeEvent } from "react";
import s from "./SettingRow.module.css";

type Props = {
  title: string;
  isIncorrect: boolean;
  inputValue: number;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export default function SettingRow({
  isIncorrect,
  inputValue,
  onChange,
  title,
}: Props) {
  return (
    <div className={s.setting_row}>
      <span className={s.label}>{title}</span>
      <input
        className={`${s.input_style} ${isIncorrect ? s.input_error : ""}`}
        type="number"
        value={inputValue}
        onChange={(e) => onChange(e)}
      />
    </div>
  );
}
