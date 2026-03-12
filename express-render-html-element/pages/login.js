export default function login() {
    return `<form action="/submit" method="POST">
            <br/>
            <input type="text" placeholder="enter name" />
            <br/>
            <br/>
            <input type="password" placeholder="enter password" />
            <br/>
            <br/>
            <button>Login</button>
        </form>
        <br/>
        <a href='/'>Home screen</a>`;
}