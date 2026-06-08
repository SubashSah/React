import { useState } from 'react';

export default function AuthInputs() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === 'email') {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div className='w-full max-w-md p-8 mx-auto rounded-lg shadow bg-linear-to-b from-[#474232] to-[#28271c] text-white'>
      <div className="flex flex-col gap-2 mb-6">
        <p>
          <label className='block mb-2 text-xs font-bold tracking-widest uppercase text-gray-500'>Email</label>
          <input
            type="email"
            className='w-100 pt-3 pb-3 pr-4 pl-4 text-base/normal bg-amber-50 text-stone-200 border border-transparent rounded shadow'
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
        </p>
        <p>
          <label className='block mb-2 text-xs font-bold tracking-widest uppercase text-gray-500'>Password</label>
          <input
            type="password"
            className='w-100 pt-3 pb-3 pr-4 pl-4 text-base/normal bg-amber-50 text-stone-200 border border-transparent rounded shadow'
            onChange={(event) =>
              handleInputChange('password', event.target.value)
            }
          />
        </p>
      </div>
      <div className=" w-full actions flex justify-center  gap-4">
        <button type="button" className=" text-button cursor-pointer bg-amber-400 px-4 py-2 font-semibold uppercase rounded text-stone-900 hover:bg-amber-500">
          Create a new account
        </button>
        <button className=' text-button cursor-pointer bg-amber-400 px-4 py-2 font-semibold uppercase rounded text-stone-900 hover:bg-amber-500' onClick={handleLogin}>Sign In</button>
      </div>
    </div>
  );
}
