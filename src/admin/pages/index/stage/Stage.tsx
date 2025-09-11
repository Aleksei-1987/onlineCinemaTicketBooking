import Header from "./components/header/Header"
import HallManagament from "./components/wrapper/HallManagament"
import HallConfiguration from "./components/wrapper/hallСonfiguration/HallConfiguration"
import s from "./Stage.module.css"
import type { StagePropsType } from "./StagePropsType"



const Stage = (props: StagePropsType) => {
    return (
      <>
      <section className={s.stage}>
          <Header id={props.id} title={props.title}/>
          <HallManagament />
          <HallConfiguration/>
        </section>
        <section className={s.stage}>
          <Header id={props.id} title={props.title}/>
          <HallConfiguration/>
        </section>
      </>
       
    )
}

export default Stage