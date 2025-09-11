import s from "./Title.module.css";

const Title = () => {
  return (
    <h1 className={s.pageHeaderTitle}>
      Идём<span>в</span>кино
    </h1>
  );
};

export default Title;
