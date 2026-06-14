export default function Keyboard(props) {

    return (
        <button
            className={`alphabets ${props.className}`}
            onClick={() => props.function(props.value)}
            disabled={props.disabled}
            aria-disabled={props.guess}
            aria-label={props.label}
        >
            {props.value}
        </button>
    )
}