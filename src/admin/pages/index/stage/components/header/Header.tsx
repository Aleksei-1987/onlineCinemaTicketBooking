import s from './Header.module.css'

const Header = ({...stage}) => {
  return (
    <header className={`${s.header} ${s.headerOpened}`}>
      <h2 className={s.title}>{stage.title}</h2>
    </header>
  );
};

export default Header;
