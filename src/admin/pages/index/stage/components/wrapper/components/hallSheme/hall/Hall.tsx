import HallWrapper from './components/hallWrapper/HallWrapper'
import s from './Hall.module.css'

const Hall = () => {
    return (
        <div className={s.hall}>
          <HallWrapper />
        </div>

    )
}

export default Hall