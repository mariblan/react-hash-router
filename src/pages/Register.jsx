import { useNavigate } from "react-router-dom";
function Register() {
  const navigate = useNavigate();
  return (
    <div>
      <form className='flex flex-col gap-2'>
        <label htmlFor='username'>
          Username:
          <input type='text' name='username' id='username' />
        </label>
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
        <h3>You already have an user?</h3>
        <button onClick={() => navigate('/login')}>Login</button>
      </div>
    </div>
  );
}

export default Register;