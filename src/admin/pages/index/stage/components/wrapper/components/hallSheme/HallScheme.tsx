import Container from "../container/Container";
import Fieldset from "../fieldset/Fieldset";
import StageParagraph from "../stageParagraph/StageParagraph";
import Hall from "./hall/Hall";
import Legend from "./legend/Legend";

const HallScheme = () => {
  return (
    <>
      <Container />
      <StageParagraph />
      <Legend />
      <StageParagraph />
      <Legend />
      <Hall />
      <Fieldset />
    </>
  );
};

export default HallScheme;
