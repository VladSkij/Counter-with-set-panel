import './CounterPanel.css'
import {Button} from "./components/Button.tsx";


type CounterPanelPropsType = {
    count:number|string,
    incClick:()=>void,
    resetClick:()=>void,
    isDisabled: {
        incBtn:boolean,
        resetBtn:boolean,
    },
    errorCounter: boolean
}

export const CounterPanel = ({count, incClick, resetClick, isDisabled, errorCounter}:CounterPanelPropsType) => {

    return (
        <div className="CounterPanel">
            <div className={`CounterPanelCount ${errorCounter?'error':""}`}>
                {count}
            </div>
            <div className="CounterPanelBtn">
                <Button title={"INC"} onClick={incClick} isDisabled={isDisabled.incBtn}/>
                <Button title={"RESET"} onClick={resetClick} isDisabled={isDisabled.resetBtn}/>
            </div>
        </div>
    );
};

