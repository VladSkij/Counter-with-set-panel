import './App.css'
import {CounterPanel} from "./CounterPanel.tsx";
import {SettingsPanel} from "./SettingsPanel.tsx";
import {useState} from "react";

function App() {

    const maxValueLocalStorage = localStorage.getItem("Max Value")
    const startValueLocalStorage = localStorage.getItem("Start Value")

    //STATE
    const [maxValue, setMaxValue] = useState<number>(maxValueLocalStorage !== null ? Number(maxValueLocalStorage) : 5);
    const [startValue, setStartValue] = useState<number>(startValueLocalStorage !== null ? Number(startValueLocalStorage) : 0);
    const [savedMax, setsavedMax] = useState<number>(maxValueLocalStorage !== null ? Number(maxValueLocalStorage) : 5);
    const [savedStart, setsavedStart] = useState<number>(startValueLocalStorage !== null ? Number(startValueLocalStorage) : 0);
    const [count, setCount] = useState<number>(startValueLocalStorage !== null ? Number(startValueLocalStorage) : 0);

    const increment = () => setCount(count + 1);
    const reset = () => setCount(savedStart);

    const setToLocalStorageHandler = () => {
        localStorage.setItem("Max Value", JSON.stringify(maxValue));
        localStorage.setItem("Start Value", JSON.stringify(startValue));
        setCount(startValue)
        setsavedMax(maxValue)
        setsavedStart(startValue)
    }

    const invalidValue = startValue < 0 || maxValue < 0 || startValue >= maxValue
    const changedSetter = savedStart !== startValue || savedMax !== maxValue
    const disabledSetBtn = invalidValue || !changedSetter
    const startError = startValue < 0 || startValue >= maxValue
    const maxError = maxValue < 0 || maxValue <= startValue

    const disabledCounterPanelBtn = {
        incBtn: count === savedMax || changedSetter,
        resetBtn: changedSetter
    }
    const errorCounter = count === savedMax || invalidValue || changedSetter

    const countValue = () => {
        if (invalidValue) return 'Incorrect value!';
        if (changedSetter) return "Enter values and press 'set'";
        return count;
    }

    return (
        <div className="Counter">
            <SettingsPanel settingFilterValues={setToLocalStorageHandler}
                           startValue={startValue}
                           maxValue={maxValue}
                           isDisabled={disabledSetBtn}
                           setMaxValue={setMaxValue}
                           setStartValue={setStartValue}
                           maxError={maxError}
                           startError={startError}

            />
            <CounterPanel count={countValue()}
                          incClick={increment}
                          resetClick={reset}
                          isDisabled={disabledCounterPanelBtn}
                          errorCounter={errorCounter}/>
        </div>
    )
}

export default App
