import type { CoursePart } from "./Content";

const Part = (props: { coursePart: CoursePart }) => {
  let coursePartAttributes: Array<React.JSX.Element> = [];
  switch (props.coursePart.kind) {
    case "basic":
      coursePartAttributes.push(<i>{props.coursePart.description}</i>);
      break;
    case "background":
      coursePartAttributes.push(<i>{props.coursePart.description}</i>);
      coursePartAttributes.push(
        <>{`submit to ${props.coursePart.backgroundMaterial}`}</>,
      );
      break;
    case "group":
      coursePartAttributes.push(
        <>{`project exercises ${props.coursePart.groupProjectCount}`}</>,
      );
      break;
  }
  return (
    <p>
      <b>
        {props.coursePart.name} {props.coursePart.exerciseCount}
      </b>
      {coursePartAttributes.map((attribute) => (
        <>
          <br />
          {attribute}
        </>
      ))}
    </p>
  );
};

export default Part;
