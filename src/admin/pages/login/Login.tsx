import Button from "../../../components/button/Button";
import PageHeader from "../../../components/pageHeader/PageHeader";
import s from "./Login.module.css";

const Login = () => {
  return (
    <>
      <PageHeader showSubtitle={true} />
      <main>
        <section className={s.login}>
          <header className={s.header}>
            <h2 className={s.title}>Авторизация</h2>
          </header>
          <div className={s.wrapper}>
            <form className={s.form}>
              <label className={s.label} htmlFor="email">
                E-mail
                <input
                  className={s.input}
                  type="email"
                  placeholder="example@domain.xyz"
                  name="email"
                  required
                />
              </label>
              <label className={s.label} htmlFor="pwd">
                Пароль
                <input
                  className={s.input}
                  type="password"
                  placeholder=""
                  name="password"
                  required
                />
              </label>
              <Button
                title="авторизоваться"
                additionalClasses={[s.button]}
                type="submit"
              />
            </form>
          </div>
        </section>
      </main>
    </>
  );
};

export default Login;
