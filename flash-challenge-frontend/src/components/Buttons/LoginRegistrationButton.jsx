import './LoginRegistrationButton.css';


function LoginRegistrationButton(props) {
    return (
        <button className="loginButton">
            <span class="text">{props.title}</span>
        </button>
    );
}

export default LoginRegistrationButton;