import Button from "../button/Button";
import Title from "./title/Title";
import s from "./Pageheader.module.css";
import type { PageHeaderPropsType } from "./PageHeaderPropstype";
import Subtitle from "./subtitle/subtitle";

const PageHeader = ({ showButton, showSubtitle }: PageHeaderPropsType) => {
  return (
    <>
      <header
        className={
          showSubtitle
            ? `${s.pageHeader} ${s.headerAdmin}`
            : `${s.pageHeader} ${s.headerClient}`
        }
      >
        <Title />
        {showSubtitle && <Subtitle />}
        {showButton && <Button title="Войти" additionalClasses={[s.pageHeaderButton]} />}
      </header>
    </>
  );
};

export default PageHeader;
