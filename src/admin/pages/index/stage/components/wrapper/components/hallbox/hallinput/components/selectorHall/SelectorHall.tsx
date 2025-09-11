import s from './SelectorHall.module.css' 

const SelectorHall = () => {
    return (
        <input
        type="radio"
        className={s.radio}
        name="chairs-hall"
        value="Зал 1"
        checked
      />
    )
}

export default SelectorHall