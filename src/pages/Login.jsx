import { useNavigate } from 'react-router-dom';
function Login() {
  const navigate = useNavigate();

  return (
    <div>
      <form className='flex flex-col gap-2'>
        <label htmlFor='email'>
          Email:
          <input type='email' name='email' id='email' />
        </label>
        <label htmlFor='password'>
          Password:
          <input type='password' name='password' id='password' />
        </label>
        <button type='submit'>Login</button>
      </form>
      <div>
        <h3>You don't have an user yet?</h3>
        <button onClick={() => navigate('/register')}>Register</button>
      </div>
    </div>
  );
}

export default Login;
