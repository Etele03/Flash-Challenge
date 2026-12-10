import './LoginRegistrationButton.css';


function LoginRegistrationButton(props) {
    return (
        <button className="loginButton" onClick={props.onClick}>
            <span className="text">{props.title}</span>
        </button>
    );
}

export default LoginRegistrationButton;