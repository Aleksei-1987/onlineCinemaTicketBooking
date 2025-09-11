import HallInput from "./hallinput/HallInput";
import s from "./Hallbox.module.css"

const Hallbox = () => {
    return (
        <ul className={s.selectorsBox}>
              <HallInput />
              <HallInput />
            </ul>
    )
}

export default Hallbox;