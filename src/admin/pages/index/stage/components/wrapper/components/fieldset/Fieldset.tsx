import Button from '../../../../../../../../components/button/Button'
import s from './Fieldset.module.css'

const Fieldset = () => {
    return (
        <fieldset className={`${s.buttons} ${s.textCenter}`}>
            <Button title='Отмена' additionalClasses={[s.button, s.buttonRegular]} />
    
              <input
                type="submit"
                value="Сохранить"
                className={`${s.button} ${s.buttonAccent}`}
              />
            </fieldset>
    )
}

export default Fieldset