import logo from '../assets/logo.png';
// import classes from  './Header.module.css';

export default function Header() {
  return (
    <header className='flex flex-col items-center justify-center mt-8 mb-8 md:mb-16' >
      <img className='object-contain mb-8 w-44 h-44' src={logo} alt="A canvas" />
      <h1 className='text-2xl font-semibold tracking-widest text-center uppercase text-amber-800'>ReactArt</h1>
      <p className='text-center text-stone-500'>A community of artists and art-lovers.</p>
    </header>
  );
}
