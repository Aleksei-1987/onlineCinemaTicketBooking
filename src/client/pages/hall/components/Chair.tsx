import s from './Chair.module.css';
import type { ChairPropsType } from "./ChairPropsType.d.ts";


const Chair = ({ isFree, isFreeVip, isSelected, isDisabled }: ChairPropsType) => {
  const classes = [
    s.chair,
    isFree && !isFreeVip ? s.free : s.taken,
    isFreeVip ? s.vip : s.taken,
    isSelected ? s.selected : '',
    isDisabled ? s.disabled : ''
  ].filter(Boolean).join(' ');

  return <span className={classes}></span>;
};

export default Chair;