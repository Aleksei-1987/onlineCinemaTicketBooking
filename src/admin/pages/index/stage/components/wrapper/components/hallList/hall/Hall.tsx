import Button from '../../../../../../../../../components/button/Button'
import s from './Hall.module.css'
import type { HallPropsType } from './HallPropsType'

const Hall = ({ ...hall }: HallPropsType) => {
  return (
    <li key={hall.id}>
      {hall.hall}
      <Button additionalClasses={[s.button]} />
    </li>
  );
};

export default Hall