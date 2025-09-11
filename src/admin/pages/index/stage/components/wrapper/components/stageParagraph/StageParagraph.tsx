import s from "./StageParagraph.module.css";

const paragraphs = [
  { id: 1, text: "Доступные залы:" },
  { id: 2, text: "Выберите зал для конфигурации:" },
  { id: 3, text: "Укажите количество рядов и максимальное количество кресел в ряду:" },
  { id: 4, text: "Теперь вы можете указать типы кресел на схеме зала:" },
  { id: 5, text: "Выберите зал для конфигурации:" },
  { id: 6, text: "Установите цены для типов кресел:" },
  { id: 7, text: "Выберите зал для открытия/закрытия продаж" },
  { id: 8, text: "Всё готово к открытию" },
];

type ParagraphType = {
  id: number;
}

const StageParagraph = ({ id,}: ParagraphType) => {
  const foundParagraph = paragraphs.find(para => para.id === id);
  
  return foundParagraph ? (
    <p className={s.stageParagraph}>{foundParagraph.text}</p>
  ) : null;
};

export default StageParagraph;