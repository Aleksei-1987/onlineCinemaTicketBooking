import s from './Index.module.css'
import PageHeader from "../../../components/pageHeader/PageHeader";
import Poster from "../../../public/poster.png";
import Stages from './stages/Stages';

const Index = () => {
  return (
    <>
    <div className={s.header}>
      <PageHeader showSubtitle={true}/>
</div>

    <Stages />
     
      
    </>
  );
};

export default Index;
