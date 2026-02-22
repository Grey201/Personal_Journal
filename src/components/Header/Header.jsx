import SelectUser from '../SelectUser/SelectUser';
import Logo from '../Logo/Logo';

export function Header() {
  return (
    <>
      <Logo image={'/logo.svg'} />
      <SelectUser />
    </>
  );
}
