import './SettingsPanel.css'
import {Button} from "./components/Button.tsx";
import {SettingPanelInput} from "./components/SettingPanelInput.tsx";

type SettingsPanelPropsType = {
    settingFilterValues: () => void
    startValue: number
    maxValue: number
    setMaxValue: (value: number) => void
    setStartValue: (value: number) => void
    isDisabled: boolean
    maxError: boolean
    startError: boolean
}

export const SettingsPanel = ({
                                  settingFilterValues,
                                  startValue,
                                  maxValue,
                                  setMaxValue,
                                  setStartValue,
                                  isDisabled,
                                  maxError,
                                  startError,

                              }: SettingsPanelPropsType) => {
    return (
        <div className="SettingPanel">
            <div className="SettingPanelInputs">
                <SettingPanelInput inputTitle={'Max value:'} value={maxValue}
                                   changedValue={setMaxValue}
                                   inputError={maxError}
                />
                <SettingPanelInput inputTitle={'Start value:'} value={startValue}
                                   changedValue={setStartValue}
                                   inputError={startError}
                />
            </div>
            <div className="SettingPanelBtn">
                <Button title={"SET"} onClick={settingFilterValues} isDisabled={isDisabled}/>
            </div>
        </div>

    );
};

