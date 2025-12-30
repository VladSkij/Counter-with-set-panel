import type {ChangeEvent} from "react";
import "./SettingPanelInput.css"

type SettingPanelInputPropsType = {
    inputTitle: string,
    value: number;
    changedValue: (value: number) => void;
    inputError: boolean;
}

export const SettingPanelInput = ({inputTitle, value, changedValue, inputError}: SettingPanelInputPropsType) => {

    const onChangeInputHandler = (e: ChangeEvent<HTMLInputElement>) => {
        changedValue(Number(e.currentTarget.value))
    }
    return (
        <div className="setting-panel">
            <span className="inputTitle">{inputTitle}</span>
            <input className={`input ${inputError?"invalid":""}`} type={"number"} value={value} onChange={onChangeInputHandler}/>
        </div>
    );
};

