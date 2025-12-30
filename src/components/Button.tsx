
type ButtonPropsType = {
    title: string,
    onClick: ()=>void,
    isDisabled:boolean,
}

export const Button = ({title, onClick, isDisabled}:ButtonPropsType) => {

    const onClickButtonHandler = () =>{
        onClick();
    }

    return (
        <button onClick={onClickButtonHandler} disabled={isDisabled}>{title}</button>
    );
};

